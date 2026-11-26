import React, { useState } from 'react';
import { CheckCircle2, Upload, ShieldCheck } from 'lucide-react';
import { AvailabilityStatus, CarType, DhakaLocation, DriverApplication, Language } from '../types';
import { CAR_TYPES, DHAKA_LOCATIONS } from '../data/drivers';
import { copy } from '../i18n/translations';
import { submitDriverApplication } from '../services/dataService';

interface ForDriversSectionProps {
  lang: Language;
  onApplicationSubmitted: (app: DriverApplication) => void;
}

export const ForDriversSection: React.FC<ForDriversSectionProps> = ({
  lang,
  onApplicationSubmitted,
}) => {
  const t = copy[lang];
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nidNumber, setNidNumber] = useState('');
  const [licenceNumber, setLicenceNumber] = useState('');
  const [experienceYears, setExperienceYears] = useState('5');
  const [previousEmployers, setPreviousEmployers] = useState('');
  const [selectedCars, setSelectedCars] = useState<CarType[]>(['Sedan']);
  const [expectedSalary, setExpectedSalary] = useState('20000');
  const [selectedAreas, setSelectedAreas] = useState<DhakaLocation[]>(['Mirpur', 'Dhanmondi']);
  const [availability, setAvailability] = useState<AvailabilityStatus>('Available Now');

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [nidFile, setNidFile] = useState<File | null>(null);
  const [licenceFile, setLicenceFile] = useState<File | null>(null);

  const [submittedApp, setSubmittedApp] = useState<DriverApplication | null>(null);
  const [error, setError] = useState('');

  const toggleCar = (car: CarType) => {
    setSelectedCars((prev) =>
      prev.includes(car) ? (prev.length > 1 ? prev.filter((c) => c !== car) : prev) : [...prev, car]
    );
  };

  const toggleArea = (area: DhakaLocation) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? (prev.length > 1 ? prev.filter((a) => a !== area) : prev) : [...prev, area]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !fullName.trim() ||
      phone.trim().length < 10 ||
      nidNumber.trim().length < 10 ||
      !licenceNumber.trim()
    ) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে নাম, সঠিক মোবাইল নম্বর, ১০/১৭ সংখ্যার NID এবং ড্রাইভিং লাইসেন্স নম্বর সঠিকভাবে পূরণ করুন।'
          : 'Please provide your full name, valid phone number, 10/17-digit NID, and driving licence number.'
      );
      return;
    }

    const app = await submitDriverApplication(
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        nidNumber: nidNumber.trim(),
        licenceNumber: licenceNumber.trim(),
        experienceYears: Number(experienceYears) || 1,
        previousEmployers: previousEmployers.trim() || 'Private family in Dhaka',
        carTypes: selectedCars,
        expectedSalary: Number(expectedSalary) || 18000,
        areas: selectedAreas,
        availability,
        photoFileName: photoFile?.name,
        nidFileName: nidFile?.name,
        licenceFileName: licenceFile?.name,
      },
      { photo: photoFile, nid: nidFile, licence: licenceFile }
    );

    setSubmittedApp(app);
    onApplicationSubmitted(app);
    setFullName('');
    setPhone('');
    setNidNumber('');
    setLicenceNumber('');
    setPreviousEmployers('');
    setPhotoFile(null);
    setNidFile(null);
    setLicenceFile(null);
  };

  return (
    <section id="for-drivers" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t.forDrivers.title}
          </h2>
          <p className="text-base text-slate-600">{t.forDrivers.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Benefits + Verification Steps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {t.forDrivers.benefits.map((b) => (
                <div key={b.title} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0B5D3B] shrink-0" />
                    <span>{b.title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900">{t.forDrivers.verificationTitle}</h3>
              <div className="space-y-3">
                {t.forDrivers.verificationSteps.map((vs) => (
                  <div key={vs.num} className="flex items-start gap-3">
                    <span className="text-xs font-bold text-[#0B5D3B] bg-[#0B5D3B]/10 px-2 py-1 rounded-md tabular-nums">
                      {vs.num}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{vs.title}</p>
                      <p className="text-xs text-slate-600">{vs.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Complete Driver Registration Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="text-lg font-bold text-slate-900">{t.forDrivers.formTitle}</h3>

            {submittedApp && (
              <div className="p-4 rounded-xl bg-[#0B5D3B]/10 border border-[#0B5D3B]/25 space-y-1 text-sm">
                <p className="font-bold text-[#0B5D3B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? `ড্রাইভার নিবন্ধন সফলভাবে জমা হয়েছে (${submittedApp.id})`
                      : `Driver Application Submitted (${submittedApp.id})`}
                  </span>
                </p>
                <p className="text-xs text-slate-700">
                  {lang === 'bn'
                    ? `${submittedApp.fullName}, আমাদের ভেরিফিকেশন টিম আপনার NID ও ড্রাইভিং লাইসেন্স যাচাই করে ২৪ ঘণ্টার মধ্যে ${submittedApp.phone} নম্বরে যোগাযোগ করবে।`
                    : `Thank you ${submittedApp.fullName}. Our Dhaka verification team will verify your NID and licence and call ${submittedApp.phone} within 24 hours.`}
                </p>
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.fullName}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: মো. সাইফুল ইসলাম' : 'e.g. Md. Saiful Islam'}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.phone}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.nid}
                  </label>
                  <input
                    type="text"
                    value={nidNumber}
                    onChange={(e) => setNidNumber(e.target.value)}
                    placeholder="1990123456789"
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.licence}
                  </label>
                  <input
                    type="text"
                    value={licenceNumber}
                    onChange={(e) => setLicenceNumber(e.target.value)}
                    placeholder="DK-DL-2019-55123"
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Document Upload Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="p-3 rounded-xl border border-dashed border-slate-300 hover:border-[#0B5D3B] bg-slate-50 text-xs text-slate-700 cursor-pointer flex flex-col items-center justify-center text-center gap-1.5 min-h-[76px]">
                  <Upload className="w-4 h-4 text-[#0B5D3B]" />
                  <span className="font-semibold">{t.forDrivers.photoUpload}</span>
                  <span className="text-[11px] text-slate-500 truncate max-w-full">
                    {photoFile ? photoFile.name : 'JPG / PNG'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>

                <label className="p-3 rounded-xl border border-dashed border-slate-300 hover:border-[#0B5D3B] bg-slate-50 text-xs text-slate-700 cursor-pointer flex flex-col items-center justify-center text-center gap-1.5 min-h-[76px]">
                  <Upload className="w-4 h-4 text-[#0B5D3B]" />
                  <span className="font-semibold">{t.forDrivers.nidUpload}</span>
                  <span className="text-[11px] text-slate-500 truncate max-w-full">
                    {nidFile ? nidFile.name : 'JPG / PNG / PDF'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setNidFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>

                <label className="p-3 rounded-xl border border-dashed border-slate-300 hover:border-[#0B5D3B] bg-slate-50 text-xs text-slate-700 cursor-pointer flex flex-col items-center justify-center text-center gap-1.5 min-h-[76px]">
                  <Upload className="w-4 h-4 text-[#0B5D3B]" />
                  <span className="font-semibold">{t.forDrivers.licenceUpload}</span>
                  <span className="text-[11px] text-slate-500 truncate max-w-full">
                    {licenceFile ? licenceFile.name : 'JPG / PNG / PDF'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setLicenceFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.experience}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.expectedSalary}
                  </label>
                  <input
                    type="number"
                    min={15000}
                    max={40000}
                    step={500}
                    value={expectedSalary}
                    onChange={(e) => setExpectedSalary(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forDrivers.availability}
                  </label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="Available Now">
                      {lang === 'bn' ? 'এখনই প্রস্তুত' : 'Available Now'}
                    </option>
                    <option value="Available This Week">
                      {lang === 'bn' ? 'এই সপ্তাহে প্রস্তুত' : 'Available This Week'}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.forDrivers.previousEmployers}
                </label>
                <input
                  type="text"
                  value={previousEmployers}
                  onChange={(e) => setPreviousEmployers(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'যেমন: গুলশান কর্পোরেট অফিস (Toyota Axio, 4 বছর)'
                      : 'e.g. Corporate Office in Gulshan (Toyota Axio, 4 yrs)'
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              {/* Car Types Multi-Select */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">{t.forDrivers.carTypes}</p>
                <div className="flex flex-wrap gap-2">
                  {CAR_TYPES.map((car) => {
                    const active = selectedCars.includes(car);
                    return (
                      <button
                        key={car}
                        type="button"
                        onClick={() => toggleCar(car)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B5D3B] text-white border-[#0B5D3B]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B5D3B]'
                        }`}
                      >
                        {car}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dhaka Areas Multi-Select */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">{t.forDrivers.areas}</p>
                <div className="flex flex-wrap gap-2">
                  {DHAKA_LOCATIONS.map((area) => {
                    const active = selectedAreas.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleArea(area)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B5D3B] text-white border-[#0B5D3B]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B5D3B]'
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {t.forDrivers.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
