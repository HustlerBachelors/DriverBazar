export type Language = 'bn' | 'en';

export type UserRole = 'owner' | 'driver';

export type CarType = 'Sedan' | 'SUV' | 'Microbus' | 'Pickup';

export type DhakaLocation =
  | 'Mirpur'
  | 'Uttara'
  | 'Dhanmondi'
  | 'Gulshan'
  | 'Banani'
  | 'Mohammadpur'
  | 'Bashundhara'
  | 'Old Dhaka';

export type AvailabilityStatus = 'Available Now' | 'Available This Week';

export interface ExperienceEntry {
  period: string;
  employerBn: string;
  employerEn: string;
  carModel: string;
  area: DhakaLocation;
}

export interface DriverReview {
  id: string;
  ownerName: string;
  ownerArea: string;
  rating: number;
  date: string;
  commentBn: string;
  commentEn: string;
}

export interface Driver {
  id: string;
  name: string;
  photo: string;
  experienceYears: number;
  carTypes: CarType[];
  location: DhakaLocation;
  areasServed: DhakaLocation[];
  salaryExpectation: number;
  rating: number;
  reviewsCount: number;
  previousWorkplaceBn: string;
  previousWorkplaceEn: string;
  availability: AvailabilityStatus;
  nidVerified: boolean;
  licenceVerified: boolean;
  phone: string;
  nidMasked: string;
  licenceNumber: string;
  workingHoursBn: string;
  workingHoursEn: string;
  languages: string[];
  distanceKm: number;
  arrivalMinutes: number;
  timeline: ExperienceEntry[];
  reviews: DriverReview[];
}

export interface UserAccount {
  uid: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  subscribed: boolean;
  subscriptionMethod?: 'bKash' | 'Nagad' | 'Card';
  subscriptionDate?: string;
}

export interface BookingRecord {
  id: string;
  type: 'test-drive' | 'single-ride' | 'monthly-hire';
  driverId?: string;
  driverName?: string;
  ownerName: string;
  ownerPhone: string;
  pickupLocation: string;
  destination?: string;
  distanceKm?: number;
  estimatedFare?: number;
  carType: CarType;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending Review';
}

export interface JobPost {
  id: string;
  ownerName: string;
  ownerPhone: string;
  carType: CarType;
  location: DhakaLocation;
  salary: number;
  workingHours: string;
  startDate: string;
  notes?: string;
  createdAt: string;
}

export interface DriverApplication {
  id: string;
  fullName: string;
  phone: string;
  nidNumber: string;
  licenceNumber: string;
  experienceYears: number;
  previousEmployers: string;
  carTypes: CarType[];
  expectedSalary: number;
  areas: DhakaLocation[];
  availability: AvailabilityStatus;
  photoFileName?: string;
  nidFileName?: string;
  licenceFileName?: string;
  createdAt: string;
}
