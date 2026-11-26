import {
  collection,
  addDoc,
  getDocs,
  doc,
  setDoc,
  getDoc,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, db, storage, isFirebaseConfigured } from '../../firebase.js';
import { INITIAL_DRIVERS } from '../data/drivers';
import {
  BookingRecord,
  Driver,
  DriverApplication,
  DriverReview,
  JobPost,
  UserAccount,
  UserRole,
} from '../types';

const KEYS = {
  USER: 'driverbazar_user_v1',
  USERS_DB: 'driverbazar_users_db_v1',
  SAVED: 'driverbazar_saved_drivers_v1',
  BOOKINGS: 'driverbazar_bookings_v1',
  JOB_POSTS: 'driverbazar_job_posts_v1',
  APPLICATIONS: 'driverbazar_driver_apps_v1',
  REVIEWS: 'driverbazar_custom_reviews_v1',
  SUBSCRIBED: 'driverbazar_subscription_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function phoneToFirebaseEmail(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `${digits}@phone.driverbazar.com.bd`;
}

export function getStoredUser(): UserAccount | null {
  return safeRead<UserAccount | null>(KEYS.USER, null);
}

export function getStoredSubscription(): boolean {
  const user = getStoredUser();
  if (user?.subscribed) return true;
  return safeRead<boolean>(KEYS.SUBSCRIBED, false);
}

export function getSavedDriverIds(): string[] {
  return safeRead<string[]>(KEYS.SAVED, []);
}

export async function toggleSavedDriver(driverId: string): Promise<string[]> {
  const current = getSavedDriverIds();
  const next = current.includes(driverId)
    ? current.filter((id) => id !== driverId)
    : [...current, driverId];
  safeWrite(KEYS.SAVED, next);

  const user = getStoredUser();
  if (isFirebaseConfigured && db && user) {
    try {
      await setDoc(
        doc(db, 'users', user.uid),
        { savedDriverIds: next, updatedAt: serverTimestamp() },
        { merge: true }
      );
    } catch {
      // Keep local persistence active
    }
  }
  return next;
}

export async function activateSubscription(
  method: 'bKash' | 'Nagad' | 'Card',
  accountRef: string
): Promise<UserAccount | null> {
  safeWrite(KEYS.SUBSCRIBED, true);
  const currentUser = getStoredUser();
  let updatedUser: UserAccount | null = currentUser;
  const now = new Date().toISOString();

  if (currentUser) {
    updatedUser = {
      ...currentUser,
      subscribed: true,
      subscriptionMethod: method,
      subscriptionDate: now,
    };
    safeWrite(KEYS.USER, updatedUser);

    const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(KEYS.USERS_DB, {});
    if (usersDb[currentUser.phone]) {
      usersDb[currentUser.phone] = { ...usersDb[currentUser.phone], ...updatedUser };
      safeWrite(KEYS.USERS_DB, usersDb);
    }
  }

  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      await addDoc(collection(db, 'subscriptions'), {
        userId: auth.currentUser.uid,
        amountBdt: 99,
        method,
        accountRef: accountRef.slice(-4),
        status: 'active',
        createdAt: serverTimestamp(),
      });
    } catch {
      // Local state already persisted
    }
  }

  return updatedUser;
}

export async function registerUser(params: {
  name: string;
  phone: string;
  password: string;
  role: UserRole;
}): Promise<UserAccount> {
  const normalizedPhone = params.phone.trim();
  const existingSub = safeRead<boolean>(KEYS.SUBSCRIBED, false);

  if (isFirebaseConfigured && auth && db) {
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        phoneToFirebaseEmail(normalizedPhone),
        params.password
      );
      await updateProfile(cred.user, { displayName: params.name.trim() });
      const account: UserAccount = {
        uid: cred.user.uid,
        name: params.name.trim(),
        phone: normalizedPhone,
        role: params.role,
        subscribed: existingSub,
      };
      await setDoc(doc(db, 'users', cred.user.uid), {
        ...account,
        createdAt: serverTimestamp(),
      });
      safeWrite(KEYS.USER, account);
      return account;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      throw new Error(message);
    }
  }

  const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(KEYS.USERS_DB, {});
  if (usersDb[normalizedPhone]) {
    throw new Error('This phone number is already registered. Please log in.');
  }

  const account: UserAccount = {
    uid: `usr-${Date.now()}`,
    name: params.name.trim(),
    phone: normalizedPhone,
    role: params.role,
    subscribed: existingSub,
  };
  usersDb[normalizedPhone] = { ...account, password: params.password };
  safeWrite(KEYS.USERS_DB, usersDb);
  safeWrite(KEYS.USER, account);
  return account;
}

export async function loginUser(params: {
  phone: string;
  password: string;
}): Promise<UserAccount> {
  const normalizedPhone = params.phone.trim();

  if (isFirebaseConfigured && auth && db) {
    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        phoneToFirebaseEmail(normalizedPhone),
        params.password
      );
      const snap = await getDoc(doc(db, 'users', cred.user.uid));
      const data = snap.exists() ? snap.data() : null;
      const account: UserAccount = {
        uid: cred.user.uid,
        name: data?.name || cred.user.displayName || 'DriverBazar User',
        phone: data?.phone || normalizedPhone,
        role: (data?.role as UserRole) || 'owner',
        subscribed: Boolean(data?.subscribed) || safeRead<boolean>(KEYS.SUBSCRIBED, false),
      };
      safeWrite(KEYS.USER, account);
      return account;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid phone or password';
      throw new Error(message);
    }
  }

  const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(KEYS.USERS_DB, {});
  const found = usersDb[normalizedPhone];
  if (!found || found.password !== params.password) {
    throw new Error('Incorrect phone number or password. Please check and try again.');
  }

  const { password: _removed, ...account } = found;
  const mergedSub = account.subscribed || safeRead<boolean>(KEYS.SUBSCRIBED, false);
  const finalAccount = { ...account, subscribed: mergedSub };
  safeWrite(KEYS.USER, finalAccount);
  return finalAccount;
}

export async function logoutUser(): Promise<void> {
  if (isFirebaseConfigured && auth) {
    try {
      await signOut(auth);
    } catch {
      // Ignore signout error
    }
  }
  localStorage.removeItem(KEYS.USER);
}

export function getBookings(): BookingRecord[] {
  return safeRead<BookingRecord[]>(KEYS.BOOKINGS, []);
}

export async function createBooking(
  booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>
): Promise<BookingRecord> {
  const record: BookingRecord = {
    ...booking,
    id: `DB-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
  };

  const current = getBookings();
  safeWrite(KEYS.BOOKINGS, [record, ...current]);

  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      await addDoc(collection(db, 'bookings'), {
        ...record,
        userId: auth.currentUser.uid,
        createdAtServer: serverTimestamp(),
      });
    } catch {
      // Local persistence already succeeded
    }
  }
  return record;
}

const DEFAULT_JOB_POSTS: JobPost[] = [
  {
    id: 'job-201',
    ownerName: 'Faisal Karim',
    ownerPhone: '01711-XXXXXX',
    carType: 'Sedan',
    location: 'Gulshan',
    salary: 22000,
    workingHours: '8:30 AM – 8:30 PM',
    startDate: '2026-12-01',
    notes: 'Toyota Premio, family and office commute in Gulshan-Banani.',
    createdAt: '2026-11-24T10:00:00.000Z',
  },
  {
    id: 'job-202',
    ownerName: 'Nadia Rahman',
    ownerPhone: '01819-XXXXXX',
    carType: 'SUV',
    location: 'Dhanmondi',
    salary: 25000,
    workingHours: '8:00 AM – 7:30 PM',
    startDate: '2026-12-05',
    notes: 'Toyota Harrier, school run and clinic visits.',
    createdAt: '2026-11-25T14:30:00.000Z',
  },
];

export function getJobPosts(): JobPost[] {
  const stored = safeRead<JobPost[]>(KEYS.JOB_POSTS, []);
  return stored.length > 0 ? stored : DEFAULT_JOB_POSTS;
}

export async function createJobPost(
  post: Omit<JobPost, 'id' | 'createdAt'>
): Promise<JobPost> {
  const created: JobPost = {
    ...post,
    id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };
  const current = getJobPosts();
  safeWrite(KEYS.JOB_POSTS, [created, ...current]);

  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      await addDoc(collection(db, 'jobPosts'), {
        ...created,
        userId: auth.currentUser.uid,
        createdAtServer: serverTimestamp(),
      });
    } catch {
      // Local persistence active
    }
  }
  return created;
}

export function getDriverApplications(): DriverApplication[] {
  return safeRead<DriverApplication[]>(KEYS.APPLICATIONS, []);
}

export async function submitDriverApplication(
  appData: Omit<DriverApplication, 'id' | 'createdAt'>,
  files?: { photo?: File | null; nid?: File | null; licence?: File | null }
): Promise<DriverApplication> {
  const id = `DRV-APP-${Math.floor(10000 + Math.random() * 90000)}`;
  let photoUrl: string | undefined;

  if (isFirebaseConfigured && storage && files) {
    const uploadAsset = async (file: File | null | undefined, folder: string) => {
      if (!file) return undefined;
      const storageRef = ref(storage!, `driver-documents/${id}/${folder}-${file.name}`);
      await uploadBytes(storageRef, file);
      return getDownloadURL(storageRef);
    };
    try {
      photoUrl = await uploadAsset(files.photo, 'photo');
      await uploadAsset(files.nid, 'nid');
      await uploadAsset(files.licence, 'licence');
    } catch {
      // Proceed cleanly with local metadata
    }
  }

  const application: DriverApplication = {
    ...appData,
    id,
    createdAt: new Date().toISOString(),
  };
  const current = getDriverApplications();
  safeWrite(KEYS.APPLICATIONS, [application, ...current]);

  if (isFirebaseConfigured && db) {
    try {
      await addDoc(collection(db, 'driverApplications'), {
        ...application,
        photoUrl: photoUrl || null,
        userId: auth?.currentUser?.uid || null,
        createdAtServer: serverTimestamp(),
      });
    } catch {
      // Local persistence active
    }
  }

  return application;
}

export function getMergedDrivers(): Driver[] {
  const customReviewsMap = safeRead<Record<string, DriverReview[]>>(KEYS.REVIEWS, {});
  return INITIAL_DRIVERS.map((drv) => {
    const extraReviews = customReviewsMap[drv.id] || [];
    if (extraReviews.length === 0) return drv;
    const allReviews = [...extraReviews, ...drv.reviews];
    const totalAdded = extraReviews.reduce((acc, r) => acc + r.rating, 0);
    const newAvg = Number(
      ((drv.rating * drv.reviewsCount + totalAdded) / (drv.reviewsCount + extraReviews.length)).toFixed(1)
    );
    return {
      ...drv,
      reviews: allReviews,
      reviewsCount: drv.reviewsCount + extraReviews.length,
      rating: newAvg,
    };
  });
}

export async function loadDriversFromFirestore(): Promise<Driver[]> {
  const localDrivers = getMergedDrivers();
  if (!isFirebaseConfigured || !db) return localDrivers;

  try {
    const q = query(collection(db, 'drivers'), orderBy('rating', 'desc'));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return localDrivers;
    const remote = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Driver, 'id'>) }));
    return remote;
  } catch {
    return localDrivers;
  }
}

export async function addDriverReview(
  driverId: string,
  review: Omit<DriverReview, 'id' | 'date'>
): Promise<DriverReview> {
  const newReview: DriverReview = {
    ...review,
    id: `rev-${Date.now()}`,
    date: 'November 2026',
  };

  const currentMap = safeRead<Record<string, DriverReview[]>>(KEYS.REVIEWS, {});
  currentMap[driverId] = [newReview, ...(currentMap[driverId] || [])];
  safeWrite(KEYS.REVIEWS, currentMap);

  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      await addDoc(collection(db, 'reviews'), {
        driverId,
        ...newReview,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });
    } catch {
      // Local persistence active
    }
  }
  return newReview;
}
