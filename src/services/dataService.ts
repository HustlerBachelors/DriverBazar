import type { User } from 'firebase/auth';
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

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let sdkPromise: Promise<{
  firebase: typeof import('../../firebase.js');
  firestore: typeof import('firebase/firestore');
  firebaseAuth: typeof import('firebase/auth');
  firebaseStorage: typeof import('firebase/storage');
}> | null = null;

async function getFirebaseSdk() {
  if (!sdkPromise) {
    sdkPromise = Promise.all([
      import('../../firebase.js'),
      import('firebase/firestore'),
      import('firebase/auth'),
      import('firebase/storage'),
    ]).then(([firebase, firestore, firebaseAuth, firebaseStorage]) => ({
      firebase,
      firestore,
      firebaseAuth,
      firebaseStorage,
    }));
  }
  return sdkPromise;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
  currentUser?: User | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    const { firebase, firestore } = await getFirebaseSdk();
    if (!firebase.isFirebaseConfigured || !firebase.db) return;
    await firestore.getDocFromServer(firestore.doc(firebase.db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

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

export function subscribeAuthChanges(
  callback: (firebaseUser: User | null) => void
): () => void {
  let active = true;
  let unsub: (() => void) | null = null;

  getFirebaseSdk()
    .then(({ firebase, firebaseAuth }) => {
      if (!active || !firebase.isFirebaseConfigured || !firebase.auth) return;
      unsub = firebaseAuth.onAuthStateChanged(firebase.auth, callback);
    })
    .catch(() => {
      // Ignore lazy SDK init failure
    });

  return () => {
    active = false;
    if (unsub) unsub();
  };
}

export async function syncFirebaseUserProfile(
  firebaseUser: User,
  preferredRole: UserRole = 'owner',
  phoneInput?: string
): Promise<UserAccount> {
  const { firebase, firestore } = await getFirebaseSdk();
  const path = `users/${firebaseUser.uid}`;
  const docRef = firestore.doc(firebase.db, 'users', firebaseUser.uid);
  const localSaved = getSavedDriverIds().slice(0, 50);
  const localSub = safeRead<boolean>(KEYS.SUBSCRIBED, false);

  try {
    const snap = await firestore.getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      const account: UserAccount = {
        uid: firebaseUser.uid,
        name: (data.name as string) || firebaseUser.displayName || 'DriverBazar User',
        phone: (data.phone as string) || phoneInput || '',
        email: firebaseUser.email || (data.email as string) || '',
        role: (data.userType as UserRole) || preferredRole,
        subscribed: Boolean(data.subscribed) || localSub,
      };
      if (Array.isArray(data.savedDriverIds)) {
        safeWrite(KEYS.SAVED, data.savedDriverIds);
      }
      if (account.subscribed) {
        safeWrite(KEYS.SUBSCRIBED, true);
      }
      safeWrite(KEYS.USER, account);
      return account;
    }

    const newAccount: UserAccount = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || 'DriverBazar User',
      phone: phoneInput?.trim() || '',
      email: firebaseUser.email || '',
      role: preferredRole,
      subscribed: localSub,
    };

    const payload: Record<string, unknown> = {
      uid: firebaseUser.uid,
      name: newAccount.name.slice(0, 80),
      userType: preferredRole,
      subscribed: localSub,
      savedDriverIds: localSaved,
      createdAt: firestore.serverTimestamp(),
      updatedAt: firestore.serverTimestamp(),
    };
    if (newAccount.phone) payload.phone = newAccount.phone.slice(0, 24);
    if (newAccount.email) payload.email = newAccount.email.slice(0, 120);

    await firestore.setDoc(docRef, payload);
    safeWrite(KEYS.USER, newAccount);
    return newAccount;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path, firebase.auth.currentUser);
  }
}

export async function loginWithGoogle(
  role: UserRole = 'owner',
  phone?: string
): Promise<UserAccount> {
  const { firebase, firebaseAuth } = await getFirebaseSdk();
  const provider = new firebaseAuth.GoogleAuthProvider();
  const result = await firebaseAuth.signInWithPopup(firebase.auth, provider);
  return syncFirebaseUserProfile(result.user, role, phone);
}

export async function toggleSavedDriver(driverId: string): Promise<string[]> {
  const current = getSavedDriverIds();
  const next = current.includes(driverId)
    ? current.filter((id) => id !== driverId)
    : [...current, driverId];
  const bounded = next.slice(0, 50);
  safeWrite(KEYS.SAVED, bounded);

  try {
    const { firebase, firestore } = await getFirebaseSdk();
    if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
      const path = `users/${firebase.auth.currentUser.uid}`;
      try {
        await firestore.updateDoc(firestore.doc(firebase.db, 'users', firebase.auth.currentUser.uid), {
          savedDriverIds: bounded,
          updatedAt: firestore.serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path, firebase.auth.currentUser);
      }
    }
  } catch {
    // Local persistence succeeded
  }
  return bounded;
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

    const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(
      KEYS.USERS_DB,
      {}
    );
    if (currentUser.phone && usersDb[currentUser.phone]) {
      usersDb[currentUser.phone] = { ...usersDb[currentUser.phone], ...updatedUser };
      safeWrite(KEYS.USERS_DB, usersDb);
    }
  }

  const { firebase, firestore } = await getFirebaseSdk();
  if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
    const last4 = accountRef.replace(/\s+/g, '').slice(-4).padStart(4, '0');
    const subPath = 'subscriptions';
    try {
      await firestore.addDoc(firestore.collection(firebase.db, subPath), {
        userId: firebase.auth.currentUser.uid,
        amountBdt: 99,
        method,
        accountLast4: last4,
        status: 'active',
        createdAt: firestore.serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, subPath, firebase.auth.currentUser);
    }

    const userPath = `users/${firebase.auth.currentUser.uid}`;
    try {
      await firestore.updateDoc(firestore.doc(firebase.db, 'users', firebase.auth.currentUser.uid), {
        subscribed: true,
        updatedAt: firestore.serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath, firebase.auth.currentUser);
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

  const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(
    KEYS.USERS_DB,
    {}
  );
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
  const usersDb = safeRead<Record<string, UserAccount & { password: string }>>(
    KEYS.USERS_DB,
    {}
  );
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
  try {
    const { firebase, firebaseAuth } = await getFirebaseSdk();
    if (firebase.isFirebaseConfigured && firebase.auth?.currentUser) {
      await firebaseAuth.signOut(firebase.auth);
    }
  } catch {
    // Ignore signout error
  }
  localStorage.removeItem(KEYS.USER);
}

export function getBookings(): BookingRecord[] {
  return safeRead<BookingRecord[]>(KEYS.BOOKINGS, []);
}

export async function loadUserBookingsFromFirestore(): Promise<BookingRecord[]> {
  const local = getBookings();
  const { firebase, firestore } = await getFirebaseSdk();
  if (!firebase.isFirebaseConfigured || !firebase.db || !firebase.auth?.currentUser) return local;

  const path = 'bookings';
  try {
    const q = firestore.query(
      firestore.collection(firebase.db, path),
      firestore.where('userId', '==', firebase.auth.currentUser.uid)
    );
    const snap = await firestore.getDocs(q);
    if (snap.empty) return local;
    const remote = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        type: data.type,
        driverId: data.driverId,
        driverName: data.driverName,
        ownerName: data.ownerName,
        ownerPhone: data.ownerPhone,
        pickupLocation: data.pickupLocation,
        destination: data.destination,
        distanceKm: data.distanceKm,
        estimatedFare: data.estimatedFare,
        carType: data.carType,
        date: data.date,
        time: data.time,
        status: data.status,
        createdAt: new Date().toISOString(),
      } as BookingRecord;
    });
    return remote.length > 0 ? remote : local;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path, firebase.auth.currentUser);
  }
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

  const { firebase, firestore } = await getFirebaseSdk();
  if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
    const path = 'bookings';
    const payload: Record<string, unknown> = {
      userId: firebase.auth.currentUser.uid,
      type: booking.type,
      ownerName: booking.ownerName.slice(0, 80),
      ownerPhone: booking.ownerPhone.slice(0, 24),
      pickupLocation: booking.pickupLocation.slice(0, 200),
      carType: booking.carType,
      date: booking.date.slice(0, 32),
      time: booking.time.slice(0, 20),
      status: 'Confirmed',
      createdAt: firestore.serverTimestamp(),
    };
    if (booking.driverId) payload.driverId = booking.driverId.slice(0, 80);
    if (booking.driverName) payload.driverName = booking.driverName.slice(0, 80);
    if (booking.destination) payload.destination = booking.destination.slice(0, 200);
    if (typeof booking.distanceKm === 'number') payload.distanceKm = booking.distanceKm;
    if (typeof booking.estimatedFare === 'number') payload.estimatedFare = booking.estimatedFare;

    try {
      const refDoc = await firestore.addDoc(firestore.collection(firebase.db, path), payload);
      record.id = refDoc.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path, firebase.auth.currentUser);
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

  const { firebase, firestore } = await getFirebaseSdk();
  if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
    const path = 'jobPosts';
    const payload: Record<string, unknown> = {
      userId: firebase.auth.currentUser.uid,
      ownerName: post.ownerName.slice(0, 80),
      ownerPhone: post.ownerPhone.slice(0, 24),
      carType: post.carType,
      location: post.location,
      salary: post.salary,
      workingHours: post.workingHours.slice(0, 80),
      startDate: post.startDate.slice(0, 32),
      status: 'open',
      createdAt: firestore.serverTimestamp(),
    };
    if (post.notes && post.notes.trim()) {
      payload.notes = post.notes.trim().slice(0, 400);
    }

    try {
      const docRef = await firestore.addDoc(firestore.collection(firebase.db, path), payload);
      created.id = docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path, firebase.auth.currentUser);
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
  const { firebase, firestore, firebaseStorage } = await getFirebaseSdk();

  if (firebase.isFirebaseConfigured && firebase.storage && firebase.auth?.currentUser && files) {
    const uploadAsset = async (file: File | null | undefined, folder: string) => {
      if (!file) return undefined;
      const storageRef = firebaseStorage.ref(
        firebase.storage,
        `driver-documents/${id}/${folder}-${file.name}`
      );
      await firebaseStorage.uploadBytes(storageRef, file);
      return firebaseStorage.getDownloadURL(storageRef);
    };
    try {
      await uploadAsset(files.photo, 'photo');
      await uploadAsset(files.nid, 'nid');
      await uploadAsset(files.licence, 'licence');
    } catch {
      // Continue cleanly with metadata
    }
  }

  const application: DriverApplication = {
    ...appData,
    id,
    createdAt: new Date().toISOString(),
  };
  const current = getDriverApplications();
  safeWrite(KEYS.APPLICATIONS, [application, ...current]);

  if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
    const path = 'driverApplications';
    const payload: Record<string, unknown> = {
      userId: firebase.auth.currentUser.uid,
      fullName: appData.fullName.slice(0, 80),
      phone: appData.phone.slice(0, 24),
      nidNumber: appData.nidNumber.slice(0, 20),
      licenceNumber: appData.licenceNumber.slice(0, 40),
      experienceYears: Math.max(1, Math.min(50, appData.experienceYears)),
      carTypes: appData.carTypes.slice(0, 4),
      expectedSalary: Math.max(10000, Math.min(100000, appData.expectedSalary)),
      areas: appData.areas.slice(0, 8),
      availability: appData.availability,
      status: 'pending',
      createdAt: firestore.serverTimestamp(),
    };
    if (appData.previousEmployers) {
      payload.previousEmployers = appData.previousEmployers.slice(0, 250);
    }
    if (appData.photoFileName) payload.photoFileName = appData.photoFileName.slice(0, 160);
    if (appData.nidFileName) payload.nidFileName = appData.nidFileName.slice(0, 160);
    if (appData.licenceFileName) payload.licenceFileName = appData.licenceFileName.slice(0, 160);

    try {
      const refDoc = await firestore.addDoc(firestore.collection(firebase.db, path), payload);
      application.id = refDoc.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path, firebase.auth.currentUser);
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
  try {
    const { firebase, firestore } = await getFirebaseSdk();
    if (!firebase.isFirebaseConfigured || !firebase.db) return localDrivers;

    const path = 'drivers';
    const q = firestore.query(
      firestore.collection(firebase.db, path),
      firestore.orderBy('rating', 'desc')
    );
    const snapshot = await firestore.getDocs(q);
    if (snapshot.empty) return localDrivers;
    const remote = snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Driver, 'id'>),
    }));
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

  const { firebase, firestore } = await getFirebaseSdk();
  if (firebase.isFirebaseConfigured && firebase.db && firebase.auth?.currentUser?.emailVerified) {
    const path = 'reviews';
    try {
      await firestore.addDoc(firestore.collection(firebase.db, path), {
        userId: firebase.auth.currentUser.uid,
        driverId: driverId.slice(0, 80),
        ownerName: review.ownerName.slice(0, 80),
        ownerArea: review.ownerArea.slice(0, 80),
        rating: review.rating,
        commentBn: review.commentBn.slice(0, 500),
        commentEn: review.commentEn.slice(0, 500),
        createdAt: firestore.serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path, firebase.auth.currentUser);
    }
  }
  return newReview;
}
