import React, { useState } from 'react';
import { CheckCircle2, Briefcase, Clock, MapPin } from 'lucide-react';
import { CarType, DhakaLocation, JobPost, Language } from '../types';
import { CAR_TYPES, DHAKA_LOCATIONS } from '../data/drivers';
import { copy } from '../i18n/translations';
import { createJobPost } from '../services/dataService';

interface MonthlyDriverSectionProps {
  lang: Language;
  jobPosts: JobPost[];
  onJobPostCreated: (post: JobPost) => void;
}

export const MonthlyDriverSection: React.FC<MonthlyDriverSectionProps> = ({
  lang,
  jobPosts,
  onJobPostCreated,
}) => {
  const t = copy[lang];
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [carType, setCarType] = useState<CarType>('Sedan');
  const [location, setLocation] = useState<DhakaLocation>('Gulshan');
  const [salary, setSalary] = useState('22000');
  const [workingHours, setWorkingHours] = useState('8:00 AM – 8:00 PM');
  const [startDate, setStartDate] = useState('2026-12-01');
  const [notes, setNotes] = useState('');
  const [submittedPost, setSubmittedPost] = useState<JobPost | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!ownerName.trim() || ownerPhone.trim().length < 10) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে নাম এবং কমপক্ষে ১০ সংখ্যার মোবাইল নম্বর দিন।'
          : 'Please enter your name and a valid phone number.'
      );
      return;
    }

    const created = await createJobPost({
      ownerName: ownerName.trim(),
      ownerPhone: ownerPhone.trim(),
      carType,
      location,
      salary: Number(salary) || 20000,
      workingHours,
      startDate,
      notes: notes.trim(),
    });
    setSubmittedPost(created);
    onJobPostCreated(created);
    setOwnerName('');
    setOwnerPhone('');
    setNotes('');
  };

  return (
    <section id="monthly-driver" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t.monthly.title}
          </h2>
          <p className="text-base text-slate-600">{t.monthly.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Tuition Terminal Model Explanation + Live Requirements */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold text-slate-900">{t.monthly.modelTitle}</h3>
              <div className="space-y-4">
                {t.monthly.modelSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-[#0B5D3B]/10 text-[#0B5D3B] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="pt-3 border-t border-slate-100 text-xs font-semibold text-[#0B5D3B]">
                {t.monthly.commissionNote}
              </p>
            </div>

            {/* Active Owner Job Posts */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#0B5D3B]" />
                <span>{t.monthly.recentPostsTitle}</span>
              </h3>
              <div className="space-y-3">
                {jobPosts.slice(0, 3).map((post) => (
                  <div
                    key={post.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-slate-900">
                        {post.carType} · {post.location}
                      </p>
                      <p className="text-xs text-slate-600 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.workingHours}
                        </span>
                        <span>·</span>
                        <span>{post.startDate}</span>
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#0B5D3B] tabular-nums whitespace-nowrap">
                      ৳{post.salary.toLocaleString('en-US')}{t.directory.perMonth}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Post a Driver Requirement Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="text-lg font-bold text-slate-900">{t.monthly.formTitle}</h3>

            {submittedPost && (
              <div className="p-4 rounded-xl bg-[#0B5D3B]/10 border border-[#0B5D3B]/25 text-sm text-slate-900 space-y-1">
                <p className="font-bold text-[#0B5D3B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? `চাহিদা সফলভাবে পোস্ট হয়েছে (${submittedPost.id})`
                      : `Driver requirement posted (${submittedPost.id})`}
                  </span>
                </p>
                <p className="text-xs text-slate-700">
                  {lang === 'bn'
                    ? `${submittedPost.location} এলাকায় ${submittedPost.carType} গাড়ির জন্য সেরা যাচাইকৃত চালকদের প্রোফাইল আপনার নম্বরে পাঠানো হবে।`
                    : `Matched verified drivers in ${submittedPost.location} for your ${submittedPost.carType} will be sent shortly.`}
                </p>
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.ownerName}
                  </label>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: মো. তানভীর আহমেদ' : 'e.g. Tanvir Ahmed'}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.ownerPhone}
                  </label>
                  <input
                    type="tel"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.carType}
                  </label>
                  <select
                    value={carType}
                    onChange={(e) => setCarType(e.target.value as CarType)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {CAR_TYPES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.location}
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value as DhakaLocation)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {DHAKA_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.salary}
                  </label>
                  <input
                    type="number"
                    min={15000}
                    max={45000}
                    step={500}
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.workingHours}
                  </label>
                  <select
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="8:00 AM – 8:00 PM">8:00 AM – 8:00 PM</option>
                    <option value="9:00 AM – 9:00 PM">9:00 AM – 9:00 PM</option>
                    <option value="7:30 AM – 6:30 PM">7:30 AM – 6:30 PM</option>
                    <option value="Full-time (Live-in)">Full-time (Live-in)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.monthly.startDate}
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.monthly.notes}
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder={
                    lang === 'bn'
                      ? 'যেমন: অটো গিয়ার সিডান, স্কুল ও অফিস ডিউটি'
                      : 'e.g. Automatic Toyota Corolla, family & office commute'
                  }
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.monthly.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
