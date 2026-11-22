import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Check, 
  X, 
  PhoneCall, 
  Clock, 
  Sparkles, 
  Globe, 
  ArrowLeft,
  HeartHandshake,
  AlertTriangle
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { translations } from '../i18n/translations';
import { SUPPORTED_LANGUAGES, type Language } from '../types';
import { AudioVoicePlayer } from '../components/AudioVoicePlayer';
import { VideoPlayerModal } from '../components/VideoPlayerModal';

export const PatientMode: React.FC = () => {
  const {
    activePatientId,
    patients,
    medicines,
    schedules,
    voiceReminders,
    currentLanguage,
    setLanguage,
    activeDose,
    simulateDoseNow,
    confirmDoseTaken,
    confirmDoseMissed,
    triggerUnconfirmedTimeout,
    activeVideoReward,
    closeVideoReward,
    guardian,
  } = useAppStore();

  const [highContrast, setHighContrast] = useState(false);
  const [missedFeedback, setMissedFeedback] = useState(false);
  const [unconfirmedSeconds, setUnconfirmedSeconds] = useState(0);

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const t = translations[currentLanguage] || translations.en;

  // Find relevant active medicine & voice reminder
  const currentMed = activeDose ? activeDose.medicine : medicines.find((m) => m.patientId === activePatient?.id && m.isActive);
  const currentSched = activeDose ? activeDose.schedule : schedules.find((s) => s.medicineId === currentMed?.id && s.isActive);
  const currentVoice = activeDose?.voiceReminder || voiceReminders.find(
    (v) => v.medicineId === currentMed?.id && v.language === currentLanguage
  );

  // Unconfirmed dose timer simulation
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (activeDose) {
      setUnconfirmedSeconds(0);
      interval = setInterval(() => {
        setUnconfirmedSeconds((prev) => {
          const next = prev + 1;
          // In demo mode, trigger escalation notification after 45 seconds of inactivity
          if (next === 45) {
            triggerUnconfirmedTimeout(activeDose.doseId);
          }
          return next;
        });
      }, 1000);
    } else {
      setUnconfirmedSeconds(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeDose]);

  const handleTaken = () => {
    const doseId = activeDose?.doseId || `dose-${Date.now()}`;
    confirmDoseTaken(doseId);
    setMissedFeedback(false);
  };

  const handleMissed = () => {
    const doseId = activeDose?.doseId || `dose-${Date.now()}`;
    confirmDoseMissed(doseId, 'Elder pressed Missed on patient mode tablet');
    setMissedFeedback(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      highContrast 
        ? 'bg-black text-white' 
        : 'bg-[#120f0d] text-[#f7f4ee]'
    } flex flex-col font-serif select-none`}>
      {/* Top Demo & Accessibility Bar */}
      <header className="w-full bg-[#1c1815] border-b border-[#c3a47b]/30 px-4 py-3 sm:px-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to="/app"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#26211d] text-[#c3a47b] hover:text-white border border-[#c3a47b]/20 text-xs sm:text-sm font-sans-ui transition-all"
            aria-label="Return to Guardian Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Guardian View</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs sm:text-sm font-sans-ui text-[#c7beaf]">
              Patient Mode: <strong className="text-[#f7f4ee]">{activePatient?.name || 'Savitri Devi'}</strong>
            </span>
          </div>
        </div>

        {/* Demo trigger & Language selector */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => simulateDoseNow()}
            className="px-3.5 py-1.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-xs sm:text-sm font-sans-ui font-bold shadow flex items-center gap-1.5 transition-all active:scale-95"
            aria-label="Simulate dose reminder right now"
          >
            <Clock className="w-4 h-4" />
            <span>Simulate Dose Time</span>
          </button>

          {/* Language Switcher */}
          <div className="inline-flex items-center gap-1 bg-[#120f0d] p-1 rounded-xl border border-[#c3a47b]/30">
            <Globe className="w-3.5 h-3.5 text-[#c3a47b] ml-1.5" />
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code as Language)}
                className={`px-2.5 py-1 rounded-lg text-xs font-sans-ui font-medium transition-all ${
                  currentLanguage === lang.code
                    ? 'bg-[#c3a47b] text-[#120f0d] font-bold shadow'
                    : 'text-[#c7beaf] hover:text-[#f7f4ee]'
                }`}
                title={lang.name}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>

          {/* High Contrast Toggle */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            className="px-2.5 py-1.5 rounded-xl bg-[#26211d] text-xs font-sans-ui text-[#c7beaf] hover:text-white border border-white/10"
            title="Toggle High Contrast for Visual Impairment"
          >
            {highContrast ? 'Normal Theme' : 'High Contrast'}
          </button>
        </div>
      </header>

      {/* Main Patient Content Area: Ultra-clear, large typography, zero cognitive clutter */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-8 flex flex-col justify-center">
        {/* Patient Greeting & Status */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c3a47b]/15 border border-[#c3a47b]/30 text-[#c3a47b] text-base sm:text-lg mb-3">
            <HeartHandshake className="w-5 h-5" />
            <span>{t.patientGreeting}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#f7f4ee] mb-3">
            {activeDose ? (
              <span>{activeDose.schedule.label}</span>
            ) : (
              <span>{currentSched?.label || "Daily Medication"}</span>
            )}
          </h1>

          <p className="text-lg sm:text-2xl text-[#c7beaf] max-w-xl mx-auto leading-relaxed">
            {currentMed?.instructions || t.patientTakeInstruction}
          </p>
        </div>

        {/* Central Medicine Card with Voice Reminder Button */}
        <div className={`p-6 sm:p-8 rounded-3xl border-2 transition-all mb-8 shadow-2xl ${
          highContrast
            ? 'bg-[#181818] border-white'
            : 'bg-[#1c1815] border-[#c3a47b]/40 shadow-[#c3a47b]/5'
        }`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="text-center sm:text-left">
              <span className="text-xs sm:text-sm font-sans-ui tracking-widest text-[#c3a47b] uppercase">
                {currentSched?.mealRelation === 'after_meal' ? 'After Breakfast / Food' : 'With Water'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee] mt-1">
                {currentMed?.name || 'Metformin 500mg'}
              </h2>
              <p className="text-base sm:text-xl text-[#c7beaf] mt-1">
                Dosage: <strong className="text-[#f7f4ee]">{currentMed?.dosage || '1 Tablet'}</strong>
                {currentMed?.purpose && ` · ${currentMed.purpose}`}
              </p>
            </div>

            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#c3a47b]">
              <Clock className="w-7 h-7 animate-pulse" />
              <span className="text-2xl sm:text-3xl font-mono font-bold">
                {currentSched?.time || '08:30'}
              </span>
            </div>
          </div>

          {/* Voice Reminder Audio Trigger */}
          <div className="pt-6">
            <AudioVoicePlayer
              voiceReminder={currentVoice}
              fallbackText={currentVoice?.transcriptText}
              language={currentLanguage}
              patientName={activePatient?.name || 'Maa'}
              autoPlay={false}
              largeButton={true}
            />
          </div>

          {/* Simulation timer helper notice */}
          {activeDose && unconfirmedSeconds > 0 && (
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-sans-ui text-stone-400">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              <span>Dose prompt active: {unconfirmedSeconds}s (Caregiver escalation alerts at 45s if unconfirmed)</span>
            </div>
          )}
        </div>

        {/* F6 Confirmation: Two HUGE Icon-Labelled Buttons (Minimum 72px+ Touch Target, No Typing) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {/* HUGE BUTTON 1: TAKEN */}
          <button
            onClick={handleTaken}
            className={`min-h-[96px] sm:min-h-[110px] p-6 rounded-3xl flex items-center justify-center gap-5 transition-all duration-200 transform active:scale-95 border-4 ${
              highContrast
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-white'
                : 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-400 shadow-xl shadow-emerald-950/50'
            }`}
            aria-label={`${t.btnTaken} - ${t.btnTakenSub}`}
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Check className="w-10 h-10 sm:w-12 sm:h-12 stroke-[3.5]" />
            </div>
            <div className="text-left">
              <span className="block text-3xl sm:text-4xl font-serif font-black tracking-wide">
                {t.btnTaken}
              </span>
              <span className="text-sm sm:text-base font-sans-ui opacity-90 block mt-0.5">
                {t.btnTakenSub}
              </span>
            </div>
          </button>

          {/* HUGE BUTTON 2: MISSED */}
          <button
            onClick={handleMissed}
            className={`min-h-[96px] sm:min-h-[110px] p-6 rounded-3xl flex items-center justify-center gap-5 transition-all duration-200 transform active:scale-95 border-4 ${
              highContrast
                ? 'bg-[#c86d51] hover:bg-[#d97757] text-white border-white'
                : 'bg-[#a94a2b] hover:bg-[#b85333] text-white border-[#d97757] shadow-xl shadow-red-950/40'
            }`}
            aria-label={`${t.btnMissed} - ${t.btnMissedSub}`}
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <X className="w-10 h-10 sm:w-12 sm:h-12 stroke-[3.5]" />
            </div>
            <div className="text-left">
              <span className="block text-3xl sm:text-4xl font-serif font-black tracking-wide">
                {t.btnMissed}
              </span>
              <span className="text-sm sm:text-base font-sans-ui opacity-90 block mt-0.5">
                {t.btnMissedSub}
              </span>
            </div>
          </button>
        </div>

        {/* Missed feedback message */}
        {missedFeedback && (
          <div className="mt-6 p-6 rounded-3xl bg-[#261612] border-2 border-[#d97757] text-center animate-fade-in">
            <div className="inline-flex p-3 rounded-full bg-[#d97757]/20 text-[#d97757] mb-2">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#f7f4ee]">
              {t.doseMissedNotice}
            </h3>
            <p className="text-base sm:text-lg text-[#c7beaf] mt-1 max-w-lg mx-auto">
              {t.doseMissedSubtitle}
            </p>
            <div className="pt-4 flex justify-center">
              <a
                href={`tel:${guardian.phone}`}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#c3a47b] text-[#120f0d] font-sans-ui font-bold text-lg hover:bg-[#dfc8a7] transition-all"
              >
                <PhoneCall className="w-5 h-5" />
                <span>{t.callGuardian} ({guardian.name})</span>
              </a>
            </div>
          </div>
        )}

        {/* Emergency Call Assistance footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-sm text-[#c7beaf]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif font-bold text-[#f7f4ee]">Smaran Loved-One Guardian Link</p>
              <p className="text-xs font-sans-ui">Connected to {guardian.name} ({guardian.relationship})</p>
            </div>
          </div>

          <a
            href={`tel:${guardian.phone}`}
            className="px-5 py-2.5 rounded-xl bg-[#1c1815] hover:bg-[#26211d] border border-[#c3a47b]/40 text-[#c3a47b] text-sm font-sans-ui font-semibold inline-flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Emergency Call ({guardian.phone})</span>
          </a>
        </div>
      </main>

      {/* F9 Post-Medication AI Video Modal (Plays on Taken) */}
      {activeVideoReward && (
        <VideoPlayerModal
          video={activeVideoReward}
          patientName={activePatient?.name || 'Maa'}
          language={currentLanguage}
          onClose={closeVideoReward}
        />
      )}
    </div>
  );
};
