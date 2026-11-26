import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DriverDirectory, DriverFilters } from './components/DriverDirectory';
import { DriverProfileModal } from './components/DriverProfileModal';
import { MonthlyDriverSection } from './components/MonthlyDriverSection';
import { SingleRideSection } from './components/SingleRideSection';
import { ForDriversSection } from './components/ForDriversSection';
import { PricingAndTrustSection } from './components/PricingAndTrustSection';
import { Footer } from './components/Footer';
import { AuthModal, LegalModal, SubscriptionModal } from './components/Modals';
import { BookingRecord, Driver, JobPost, Language, UserAccount } from './types';
import {
  getBookings,
  getJobPosts,
  getMergedDrivers,
  getSavedDriverIds,
  getStoredSubscription,
  getStoredUser,
  loadDriversFromFirestore,
  loadUserBookingsFromFirestore,
  subscribeAuthChanges,
  syncFirebaseUserProfile,
  testConnection,
  toggleSavedDriver,
} from './services/dataService';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [drivers, setDrivers] = useState<Driver[]>(() => getMergedDrivers());
  const [user, setUser] = useState<UserAccount | null>(() => getStoredUser());
  const [isSubscribed, setIsSubscribed] = useState<boolean>(() => getStoredSubscription());
  const [savedDriverIds, setSavedDriverIds] = useState<string[]>(() => getSavedDriverIds());
  const [bookings, setBookings] = useState<BookingRecord[]>(() => getBookings());
  const [jobPosts, setJobPosts] = useState<JobPost[]>(() => getJobPosts());

  const [filters, setFilters] = useState<DriverFilters>({
    search: '',
    location: 'All',
    carType: 'All',
    experience: 'All',
    maxSalary: 28000,
    minRating: 'All',
    availability: 'All',
    savedOnly: false,
  });

  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [singleRideDriver, setSingleRideDriver] = useState<Driver | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    testConnection();
    loadDriversFromFirestore().then((loaded) => {
      if (loaded.length > 0) setDrivers(loaded);
    });
    const unsubscribe = subscribeAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const synced = await syncFirebaseUserProfile(firebaseUser);
          setUser(synced);
          if (synced.subscribed) setIsSubscribed(true);
          setSavedDriverIds(getSavedDriverIds());
          const remoteBookings = await loadUserBookingsFromFirestore();
          setBookings(remoteBookings);
        } catch {
          // Keep existing local state on transient sync error
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const handleToggleSave = async (driverId: string) => {
    const updated = await toggleSavedDriver(driverId);
    setSavedDriverIds(updated);
  };

  const handleQuickSearch = (quick: { location: string; carType: string; experience: string }) => {
    setFilters((prev) => ({
      ...prev,
      location: quick.location,
      carType: quick.carType,
      experience: quick.experience,
      savedOnly: false,
    }));
  };

  const handleShowSaved = () => {
    setFilters((prev) => ({ ...prev, savedOnly: true }));
    document.getElementById('find-driver')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReviewAdded = () => {
    const refreshed = getMergedDrivers();
    setDrivers(refreshed);
    if (selectedDriver) {
      const updatedSelected = refreshed.find((d) => d.id === selectedDriver.id) || null;
      setSelectedDriver(updatedSelected);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        setLang={setLang}
        user={user}
        isSubscribed={isSubscribed}
        savedCount={savedDriverIds.length}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSubscription={() => setSubModalOpen(true)}
        onShowSaved={handleShowSaved}
      />

      <main className="flex-1">
        <HeroSection lang={lang} onQuickSearch={handleQuickSearch} />

        <HowItWorksSection
          lang={lang}
          onOpenSubscription={() => setSubModalOpen(true)}
        />

        <DriverDirectory
          lang={lang}
          drivers={drivers}
          filters={filters}
          setFilters={setFilters}
          savedDriverIds={savedDriverIds}
          isSubscribed={isSubscribed}
          onToggleSave={handleToggleSave}
          onSelectDriver={(drv) => setSelectedDriver(drv)}
          onOpenSubscription={() => setSubModalOpen(true)}
        />

        <MonthlyDriverSection
          lang={lang}
          jobPosts={jobPosts}
          onJobPostCreated={(post) => setJobPosts((prev) => [post, ...prev])}
        />

        <SingleRideSection
          lang={lang}
          drivers={drivers}
          preselectedDriver={singleRideDriver}
          onSelectDriverForRide={(drv) => setSingleRideDriver(drv)}
          onBookingCreated={(booking) => setBookings((prev) => [booking, ...prev])}
        />

        <ForDriversSection
          lang={lang}
          onApplicationSubmitted={() => {}}
        />

        <PricingAndTrustSection
          lang={lang}
          isSubscribed={isSubscribed}
          onOpenSubscription={() => setSubModalOpen(true)}
        />
      </main>

      <Footer lang={lang} onOpenLegal={(tab) => setLegalTab(tab)} />

      {/* Interactive Modals */}
      <DriverProfileModal
        driver={selectedDriver}
        lang={lang}
        isSubscribed={isSubscribed}
        isSaved={selectedDriver ? savedDriverIds.includes(selectedDriver.id) : false}
        onClose={() => setSelectedDriver(null)}
        onToggleSave={handleToggleSave}
        onOpenSubscription={() => setSubModalOpen(true)}
        onBookSingleRideForDriver={(drv) => {
          setSingleRideDriver(drv);
          setSelectedDriver(null);
          document.getElementById('single-ride')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onBookingCreated={(booking) => setBookings((prev) => [booking, ...prev])}
        onReviewAdded={handleReviewAdded}
      />

      <AuthModal
        open={authModalOpen}
        lang={lang}
        user={user}
        isSubscribed={isSubscribed}
        bookings={bookings}
        savedCount={savedDriverIds.length}
        onClose={() => setAuthModalOpen(false)}
        onAuthChange={(nextUser) => {
          setUser(nextUser);
          if (nextUser?.subscribed) setIsSubscribed(true);
        }}
        onOpenSubscription={() => setSubModalOpen(true)}
      />

      <SubscriptionModal
        open={subModalOpen}
        lang={lang}
        onClose={() => setSubModalOpen(false)}
        onActivated={(updatedUser) => {
          setIsSubscribed(true);
          if (updatedUser) setUser(updatedUser);
        }}
      />

      <LegalModal
        tab={legalTab}
        lang={lang}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
