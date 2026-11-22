import React, { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mic, 
  Video, 
  ShieldCheck, 
  Bell, 
  Play, 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  Volume2,
  Lock,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, type Language } from '../types';
import { ttsService } from '../services/ttsService';
import { AuthModal } from '../components/AuthModal';

// Lazy load the 3D showcase Scene
const Scene = lazy(() => import('../components/Scene').then(m => ({ default: m.Scene })));

export const LandingPage: React.FC = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewingLanguage, setPreviewingLanguage] = useState<Language>('hi');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const sampleVoicePhrases: Record<Language, { phrase: string; relation: string; name: string }> = {
    hi: {
      phrase: "नमस्ते माँ! सुबह की चाय के बाद अपनी दवाई ले लीजिए। कबीर आपको शाम को कॉल करेगा!",
      relation: "बेटी प्रिया (Daughter Priya)",
      name: "Hindi"
    },
    kn: {
      phrase: "ನಮಸ್ಕಾರ ಅಪ್ಪಾಜಿ! ನಿಮ್ಮ ಬೆಳಗಿನ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ. ನಾವು ನಿಮ್ಮನ್ನು ತುಂಬಾ ಪ್ರೀತಿಸುತ್ತೇವೆ!",
      relation: "ಮಗ ರಮೇಶ್ (Son Ramesh)",
      name: "Kannada"
    },
    ta: {
      phrase: "வணக்கம் அம்மா! காலை உணவுக்குப் பிறகு மருந்தைச் சாப்பிடவும். மாலையில் பேசுகிறேன்!",
      relation: "மகள் காயத்ரி (Daughter Gayathri)",
      name: "Tamil"
    },
    te: {
      phrase: "నమస్కారం నాన్నగారు! ఉదయపు మందు వేసుకోండి. సాయంత్రం మేము వస్తున్నాము!",
      relation: "అమ్మాయి శైలజ (Daughter Sailaja)",
      name: "Telugu"
    },
    en: {
      phrase: "Good morning, Mom! Please take your blood sugar tablet with warm water. Kabir says hello!",
      relation: "Son Rahul (Bangalore)",
      name: "English"
    }
  };

  const handleTestLanguageVoice = (lang: Language) => {
    setPreviewingLanguage(lang);
    setIsPlayingAudio(true);
    ttsService.speak(sampleVoicePhrases[lang].phrase, lang, () => {
      setIsPlayingAudio(false);
    });
  };

  const faqs = [
    {
      q: "How does Smaran differ from a regular phone alarm or pillbox?",
      a: "Generic phone alarms and sterile beeps are routinely ignored or cause anxiety for elderly elders. Smaran delivers reminders recorded in a family member's own voice and native mother tongue, and instantly rewards confirmed doses with an AI-generated personalized family video."
    },
    {
      q: "What happens if a dose is missed or left unconfirmed?",
      a: "If the patient taps 'Missed' or if a dose remains unconfirmed past the guardian's configured grace window (default 30 minutes), Smaran immediately alerts the guardian via dashboard escalation and simulated SMS/push notification. By medical privacy design, specific medication names are never exposed in external notifications."
    },
    {
      q: "Can elders use Patient Mode without any technological experience?",
      a: "Yes. Patient Mode at /patient is designed specifically for geriatric ease: ultra-large typography, high contrast, zero typing, and two giant icon-labelled touch targets (minimum 72px+). It works in their mother tongue with single-tap simplicity."
    },
    {
      q: "How does the AI emotional video generation work?",
      a: "Guardians upload family photos (birthdays, grandchildren, garden moments) and write heartfelt prompts. Smaran's background generative engine weaves them into warm cinematic memory videos. Guardians preview and approve each video before it enters the elder's daily rotation."
    },
    {
      q: "Which languages are supported?",
      a: "Smaran launches with full native support for Hindi, Kannada, Tamil, Telugu, and English, with an extensible i18n architecture ready to add Marathi, Bengali, and Gujarati."
    },
    {
      q: "How is our family privacy and medical data protected?",
      a: "Explicit guardian consent is required before saving voice clips, photos, or medication schedules. All data is stored securely, medicine names are excluded from external notification text, and you maintain complete one-click delete controls for all voice and memory assets."
    }
  ];

  return (
    <div className="min-h-screen bg-[#120f0d] text-[#f7f4ee] font-serif selection:bg-[#c3a47b] selection:text-[#120f0d]">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#120f0d]/90 backdrop-blur-md border-b border-[#c3a47b]/20 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-decoration-none group">
            <span className="w-10 h-10 rounded-2xl bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              स्म
            </span>
            <div>
              <span className="text-2xl font-serif font-black tracking-tight text-[#f7f4ee] block leading-none">
                Smaran
              </span>
              <span className="text-[10px] font-sans-ui text-[#c3a47b] tracking-wider uppercase block mt-0.5">
                Voice-First Medication Care
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-sans-ui text-[#c7beaf]">
            <a href="#how-it-works" className="hover:text-[#c3a47b] transition-colors">How It Works</a>
            <a href="#features" className="hover:text-[#c3a47b] transition-colors">Signature Features</a>
            <a href="#guardians" className="hover:text-[#c3a47b] transition-colors">For Guardians</a>
            <a href="#patients" className="hover:text-[#c3a47b] transition-colors">Patient Mode</a>
            <a href="#languages" className="hover:text-[#c3a47b] transition-colors">Languages</a>
            <a href="#privacy" className="hover:text-[#c3a47b] transition-colors">Privacy</a>
            <a href="#faq" className="hover:text-[#c3a47b] transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/patient"
              className="px-3.5 py-2 rounded-xl bg-[#26211d] text-[#c3a47b] hover:text-white border border-[#c3a47b]/30 text-xs font-sans-ui font-semibold flex items-center gap-1.5 transition-all shadow"
            >
              <span>Patient Mode</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/app"
              className="px-4 py-2 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-xs font-sans-ui font-bold shadow-md transition-all active:scale-95 flex items-center gap-1.5"
            >
              <span>Open Guardian App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO with 3D SHOWCASE */}
      <section className="relative px-4 sm:px-8 pt-12 pb-20 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c3a47b]/10 border border-[#c3a47b]/30 text-[#c3a47b] text-xs font-sans-ui tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Voice-First Medication Adherence for Elders</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#f7f4ee] leading-[1.1]">
            Care in the Voice They Know by Heart
          </h1>

          <p className="text-base sm:text-xl font-serif text-[#c7beaf] leading-relaxed">
            When adult children live cities away, Smaran turns lonely pill reminders into warm family moments — spoken in your own voice and mother tongue, rewarded with cherished AI family videos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/app"
              className="px-8 py-4 rounded-2xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-lg shadow-xl shadow-[#c3a47b]/10 transition-all active:scale-95 flex items-center gap-2"
            >
              <span>Get Started as Guardian</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/patient"
              className="px-8 py-4 rounded-2xl bg-[#1c1815] hover:bg-[#26211d] border border-[#c3a47b]/40 text-[#c3a47b] hover:text-white font-serif font-bold text-lg shadow transition-all flex items-center gap-2"
            >
              <span>Experience Patient Mode (One Tap)</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3D Hero Showcase Component (Inside Full-Width Frame) */}
        <div className="w-full my-6">
          <Suspense fallback={
            <div className="shader-frame flex items-center justify-center bg-[#181411]">
              <div className="text-center space-y-3">
                <div className="w-8 h-8 border-2 border-[#c3a47b] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-xs text-[#c3a47b] font-sans-ui tracking-widest uppercase">Loading 3D Memory Showcase...</p>
              </div>
            </div>
          }>
            <Scene />
          </Suspense>
        </div>

        {/* Quick differentiators badge row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-center text-xs font-sans-ui text-[#c7beaf]">
          <div className="p-4 rounded-2xl bg-[#1c1815]/70 border border-white/5">
            <strong className="text-[#c3a47b] block text-sm font-serif mb-1">Loved One's Voice & Tongue</strong>
            <span>Recorded in Hindi, Kannada, Tamil, Telugu, or English</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#1c1815]/70 border border-white/5">
            <strong className="text-[#c3a47b] block text-sm font-serif mb-1">AI Emotional Video Reward</strong>
            <span>Personalized family memories delivered upon confirmed dose</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#1c1815]/70 border border-white/5">
            <strong className="text-[#c3a47b] block text-sm font-serif mb-1">30-Min Peace-of-Mind Escalation</strong>
            <span>Automated alerts if doses remain unconfirmed or missed</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM */}
      <section className="px-4 sm:px-8 py-20 bg-[#161311] border-y border-[#c3a47b]/15">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-sans-ui tracking-widest text-[#d97757] uppercase font-semibold">
              The Reality of Elder Caregiving
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
              Generic Alarms Don't Care. Loved Ones Do.
            </h2>
            <p className="text-base sm:text-lg text-[#c7beaf]">
              Over 50% of elderly patients fail to adhere to chronic prescriptions not out of defiance, but because modern reminder tools are cold, clinical, and easy to dismiss.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1c1815] border border-white/5 space-y-4">
              <span className="text-3xl">🔕</span>
              <h3 className="text-xl font-bold text-[#f7f4ee]">Ignored Digital Alarms</h3>
              <p className="text-sm text-[#c7beaf] leading-relaxed">
                Standard smartphone alarms sound like kitchen timers. Elders swipe them away or leave the phone in another room, forgetting the dose minutes later.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#1c1815] border border-white/5 space-y-4">
              <span className="text-3xl">🏙️</span>
              <h3 className="text-xl font-bold text-[#f7f4ee]">Long-Distance Anxiety</h3>
              <p className="text-sm text-[#c7beaf] leading-relaxed">
                Adult children working in distant cities spend their workdays stressed: <em>"Did Maa take her BP medicine after breakfast? Did Papa take his heart tablet?"</em>
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#1c1815] border border-white/5 space-y-4">
              <span className="text-3xl">📱</span>
              <h3 className="text-xl font-bold text-[#f7f4ee]">Cognitive Clutter & Typing</h3>
              <p className="text-sm text-[#c7beaf] leading-relaxed">
                Typical health apps demand typing, navigating small dropdown menus, and reading complex clinical labels in foreign languages that confuse elders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS IN 4 STEPS */}
      <section id="how-it-works" className="px-4 sm:px-8 py-24 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
            Simple 4-Step Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
            How Smaran Bridges Generations
          </h2>
          <p className="text-base text-[#c7beaf]">
            From daughter's phone in Bangalore to mother's tablet in Lucknow, care flows naturally through emotional connection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="p-6 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 relative space-y-4">
            <span className="w-10 h-10 rounded-full bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-base font-sans-ui">
              01
            </span>
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">Guardian Sets Up Schedule</h3>
            <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
              Adult child registers the elder, records personalized audio in their mother tongue, and schedules morning, afternoon, and night dose times.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 relative space-y-4">
            <span className="w-10 h-10 rounded-full bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-base font-sans-ui">
              02
            </span>
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">Elder Hears Loved Voice</h3>
            <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
              At scheduled dose time, the tablet sounds with daughter Priya's voice: <em>"Maa, take your sugar tablet with warm water! Kabir misses you."</em>
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 relative space-y-4">
            <span className="w-10 h-10 rounded-full bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-base font-sans-ui">
              03
            </span>
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">One-Tap Confirmation</h3>
            <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
              Zero typing. The elder taps one of two huge buttons: <strong className="text-emerald-400">TAKEN</strong> or <strong className="text-[#d97757]">MISSED</strong>.
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 relative space-y-4">
            <span className="w-10 h-10 rounded-full bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-base font-sans-ui">
              04
            </span>
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">AI Family Video Unlocks</h3>
            <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
              On confirmation, an AI video generated from family photos immediately plays within 3 seconds, filling the room with smiles and affection.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE TWO SIGNATURE FEATURES */}
      <section id="features" className="px-4 sm:px-8 py-20 bg-[#171412] border-y border-[#c3a47b]/15">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
              Proprietary Care Innovations
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
              The Two Core Differentiators
            </h2>
          </div>

          {/* Differentiator 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] text-xs font-sans-ui font-semibold">
                <Mic className="w-4 h-4" />
                <span>Differentiator #1</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#f7f4ee]">
                Personalized Voice Reminders in Mother Tongue
              </h3>
              <p className="text-sm sm:text-base text-[#c7beaf] leading-relaxed">
                Rather than robotic synthesized beeps, guardians record reminders directly in their own voice using the browser microphone. Each dose can carry a custom recording in Hindi, Kannada, Tamil, Telugu, or English.
              </p>
              <ul className="space-y-2 text-sm text-[#f7f4ee] pt-2">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>In-browser recording with preview, replace, and delete controls</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>Intelligent speech synthesis fallback if no audio is recorded yet</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>Reassuring cadence adapted for geriatric hearing comfort</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/30 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] flex items-center justify-center">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#f7f4ee]">Voice Reminder Studio</h4>
                    <p className="text-xs text-[#c3a47b] font-sans-ui">Recorded by Daughter Priya</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-xs font-mono">
                  Active (Hindi)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#120f0d] border border-white/5 space-y-3">
                <p className="text-sm font-serif italic text-[#f7f4ee]">
                  "नमस्ते माँ! सुबह की चाय के बाद अपनी शुगर वाली गोली ले लीजिए। आज शाम को कबीर आपसे वीडियो कॉल पर बात करेगा। अपना ध्यान रखना!"
                </p>
                <div className="flex items-center justify-between text-xs text-stone-400 font-sans-ui pt-2 border-t border-white/5">
                  <span>Duration: 14s</span>
                  <button
                    onClick={() => handleTestLanguageVoice('hi')}
                    className="text-[#c3a47b] hover:underline flex items-center gap-1 font-bold"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Audio Sample</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Differentiator 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 p-8 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/30 shadow-2xl space-y-5">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-[#c3a47b]/40">
                <img
                  src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80"
                  alt="Family video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#c3a47b] text-[#120f0d] flex items-center justify-center shadow-2xl">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 text-xs font-sans-ui text-[#c3a47b] border border-[#c3a47b]/30">
                  Reward Unlocked: Dose Confirmed
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-sans-ui text-stone-400">
                <span>Theme: Grandkids & Celebrations</span>
                <span className="text-emerald-400 font-bold">Approved by Guardian</span>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] text-xs font-sans-ui font-semibold">
                <Video className="w-4 h-4" />
                <span>Differentiator #2</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#f7f4ee]">
                AI Emotional Video Reward Delivery
              </h3>
              <p className="text-sm sm:text-base text-[#c7beaf] leading-relaxed">
                Immediately after the elder confirms their dose, an AI-generated video created from memories the guardian shared plays automatically within 3 seconds. It transforms medication adherence from an unwelcome chore into a moment of family joy.
              </p>
              <ul className="space-y-2 text-sm text-[#f7f4ee] pt-2">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>Guardian uploads family albums; AI generates 5-10s background memory videos</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>Guardian previews, approves, or regenerates before videos enter rotation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#c3a47b]" />
                  <span>Rotates videos across successive doses; never plays on Missed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FOR GUARDIANS */}
      <section id="guardians" className="px-4 sm:px-8 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
              Peace of Mind for Adult Children
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
              Stay Connected Without Being Intrusive
            </h2>
            <p className="text-base text-[#c7beaf] leading-relaxed">
              Living miles away shouldn't mean feeling powerless. Smaran gives you quiet confidence with real-time adherence analytics and gentle 30-minute escalation alerts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#1c1815] border border-white/5 space-y-2">
                <Clock className="w-5 h-5 text-[#c3a47b]" />
                <h4 className="font-bold text-[#f7f4ee]">Configurable Grace Period</h4>
                <p className="text-xs text-[#c7beaf]">
                  Default 30 minutes before an escalation alert triggers. You decide how long to wait.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1815] border border-white/5 space-y-2">
                <Bell className="w-5 h-5 text-[#d97757]" />
                <h4 className="font-bold text-[#f7f4ee]">SMS & Push Dispatch</h4>
                <p className="text-xs text-[#c7beaf]">
                  Automated notifications when a dose is missed so you can pick up the phone and check in.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/app"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-sans-ui font-bold text-sm shadow"
              >
                <span>Open Guardian Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-sans-ui text-[#c3a47b] uppercase tracking-wider font-semibold">
                Simulated Caregiver Alert Preview
              </span>
              <span className="text-[11px] text-stone-400 font-mono">13:45 IST</span>
            </div>

            {/* Notification Bubble */}
            <div className="p-4 rounded-2xl bg-[#261511] border border-[#d97757] space-y-2">
              <div className="flex items-center gap-2 text-xs font-sans-ui text-[#d97757] font-bold">
                <Bell className="w-4 h-4" />
                <span>Smaran Escalation Alert · SMS to +91 98765 43210</span>
              </div>
              <p className="text-sm font-serif text-[#f7f4ee]">
                "Alert: Savitri Devi's scheduled afternoon dose at 13:30 has remained unconfirmed for 30 minutes. Please check in with her."
              </p>
              <div className="flex items-center justify-between pt-1 text-[11px] font-sans-ui text-stone-400">
                <span className="text-emerald-400">✓ Medicine name hidden for medical privacy</span>
                <span className="underline text-[#c3a47b]">Call Maa Now</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FOR PATIENTS (PATIENT MODE) */}
      <section id="patients" className="px-4 sm:px-8 py-20 bg-[#171412] border-y border-[#c3a47b]/15">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
              Geriatric Design Excellence
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
              Patient Mode: The Opposite of Flashy
            </h2>
            <p className="text-base text-[#c7beaf]">
              Huge text, huge buttons (72px+ touch target), minimal motion, zero typing. Works with one single tap on any tablet.
            </p>
          </div>

          {/* Interactive Mockup of Patient Mode Screen */}
          <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#120f0d] border-2 border-[#c3a47b] shadow-2xl text-left space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-sans-ui text-[#c3a47b] uppercase tracking-wider">Namaste Savitri Ji</span>
                <h3 className="text-3xl font-serif font-bold text-[#f7f4ee]">Morning Dose (08:30)</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#1c1815] border border-[#c3a47b]/30 text-xs font-mono text-[#c3a47b]">
                1 Tablet · Sugar Balance
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Volume2 className="w-8 h-8 text-[#c3a47b]" />
                <div>
                  <p className="text-lg font-bold text-[#f7f4ee]">🔊 Listen to Priya's Voice</p>
                  <p className="text-xs text-[#c7beaf]">Spoken in your mother tongue (Hindi)</p>
                </div>
              </div>
              <button
                onClick={() => handleTestLanguageVoice('hi')}
                className="px-4 py-2 rounded-xl bg-[#c3a47b] text-[#120f0d] text-xs font-sans-ui font-bold"
              >
                Play Voice
              </button>
            </div>

            {/* Giant Mockup Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <Link
                to="/patient"
                className="p-5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-serif font-black text-center border-2 border-emerald-400 shadow-lg"
              >
                <span className="block text-2xl font-black">TAKEN</span>
                <span className="text-xs font-sans-ui opacity-90 block mt-0.5">दवाई ले ली</span>
              </Link>

              <Link
                to="/patient"
                className="p-5 rounded-2xl bg-[#a94a2b] hover:bg-[#b85333] text-white font-serif font-black text-center border-2 border-[#d97757] shadow-lg"
              >
                <span className="block text-2xl font-black">MISSED</span>
                <span className="text-xs font-sans-ui opacity-90 block mt-0.5">नहीं ली / मदद चाहिए</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: LANGUAGES SUPPORTED */}
      <section id="languages" className="px-4 sm:px-8 py-20 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
            Pan-Indian Linguistic Harmony
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
            5 Languages at Launch
          </h2>
          <p className="text-base text-[#c7beaf]">
            Click any language below to preview how voice reminders sound in that mother tongue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = previewingLanguage === lang.code;
            const phraseData = sampleVoicePhrases[lang.code as Language];

            return (
              <div
                key={lang.code}
                onClick={() => handleTestLanguageVoice(lang.code as Language)}
                className={`p-6 rounded-2xl bg-[#1c1815] border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-4 hover:border-[#c3a47b] ${
                  isSelected ? 'border-[#c3a47b] shadow-xl shadow-[#c3a47b]/10 bg-[#261f19]' : 'border-white/5'
                }`}
              >
                <div>
                  <span className="text-3xl block mb-2">{lang.flag}</span>
                  <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">
                    {lang.nativeName}
                  </h3>
                  <span className="text-xs font-sans-ui text-[#c3a47b]">
                    {lang.name}
                  </span>
                  <p className="text-xs font-serif text-[#c7beaf] mt-3 line-clamp-3 italic">
                    "{phraseData.phrase}"
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-sans-ui text-[#c3a47b]">
                  <span>{phraseData.relation}</span>
                  {isSelected && isPlayingAudio ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>Playing</span>
                    </span>
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: PRIVACY & CONSENT */}
      <section id="privacy" className="px-4 sm:px-8 py-20 bg-[#161311] border-y border-[#c3a47b]/15">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-sans-ui tracking-widest text-[#7f9976] uppercase font-semibold">
              Medical Privacy By Design
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
              Your Family's Trust Comes First
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#1c1815] border border-white/5 space-y-3">
              <Lock className="w-8 h-8 text-[#c3a47b]" />
              <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">No Medicine Names in SMS</h3>
              <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
                External carriers and phone lockscreens never see diagnoses or medication names. SMS alerts strictly report confirmation timing.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#1c1815] border border-white/5 space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#c3a47b]" />
              <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">Explicit Guardian Consent</h3>
              <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
                Before storing voice audio or memory photos, guardians confirm explicit consent under strict data governance standards.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#1c1815] border border-white/5 space-y-3">
              <UserCheck className="w-8 h-8 text-[#c3a47b]" />
              <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">Guardian-Approved Videos</h3>
              <p className="text-xs sm:text-sm text-[#c7beaf] leading-relaxed">
                Every AI generated video must be previewed and approved by the guardian before it ever plays to the elder. Delete controls on demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ & FINAL CTA */}
      <section id="faq" className="px-4 sm:px-8 py-24 max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-sans-ui tracking-widest text-[#c3a47b] uppercase font-semibold">
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#f7f4ee]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 transition-all cursor-pointer"
                onClick={() => setOpenFaq(isOpen ? null : index)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#f7f4ee]">
                    {faq.q}
                  </h3>
                  <button className="text-[#c3a47b]">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
                {isOpen && (
                  <p className="text-sm font-serif text-[#c7beaf] mt-3 pt-3 border-t border-white/10 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Final CTA Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#2a221b] to-[#1c1815] border border-[#c3a47b]/40 text-center space-y-6 shadow-2xl">
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7f4ee]">
            Bring Warmth Back to Your Parents' Health
          </h3>
          <p className="text-base font-serif text-[#c7beaf] max-w-xl mx-auto leading-relaxed">
            Experience the working MVP today: set up medicines, record your voice, generate family video rewards, and test real-time adherence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/app"
              className="px-8 py-4 rounded-2xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-lg shadow-xl"
            >
              Open Guardian App
            </Link>
            <Link
              to="/patient"
              className="px-8 py-4 rounded-2xl bg-[#120f0d] hover:bg-[#26211d] text-[#c3a47b] border border-[#c3a47b]/40 font-serif font-bold text-lg"
            >
              Test Patient Mode Now
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: FOOTER WITH MEDICAL DISCLAIMER */}
      <footer className="px-4 sm:px-8 py-12 bg-[#0d0b0a] border-t border-white/10 text-xs font-serif text-stone-500">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-base">
                स्म
              </span>
              <span className="text-lg font-serif font-bold text-[#f7f4ee]">Smaran</span>
            </div>
            <p className="font-sans-ui text-stone-400">
              © {new Date().getFullYear()} Smaran Health. Designed with empathy for our elders.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#14110f] border border-white/5 text-[11px] leading-relaxed text-stone-400">
            <strong className="text-stone-300 block mb-1">Medical Reminder Disclaimer (Mandatory Regulatory Notice):</strong>
            Smaran is an assistive medication adherence and family connection platform designed to prompt timely pill intake through audio reminders and memory reinforcement. Smaran is NOT a certified medical device, does NOT diagnose ailments, check drug interactions, or prescribe medical treatments. All schedules, dosages, and drug regimens must be prescribed and supervised by a licensed physician or medical doctor. In medical emergencies, immediately contact your local hospital emergency services.
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
};
