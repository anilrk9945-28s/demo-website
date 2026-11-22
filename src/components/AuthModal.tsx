import React, { useState } from 'react';
import { X, ShieldCheck, Phone, CheckCircle, ArrowRight, Lock } from 'lucide-react';
import { authService } from '../services/authService';
import { useAppStore } from '../store/useAppStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { setGuardian } = useAppStore();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');

  // Form fields
  const [name, setName] = useState('Priya Sharma');
  const [relationship, setRelationship] = useState('Daughter');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [otpCode, setOtpCode] = useState('');
  const [consent, setConsent] = useState(true);

  // Status
  const [generatedDemoOtp, setGeneratedDemoOtp] = useState<string>('482910');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number (e.g. +91 98765 43210).');
      return;
    }
    setError(null);
    setIsLoading(true);

    try {
      const res = await authService.requestOtp(phone);
      setGeneratedDemoOtp(res.demoCode);
      setStep('otp');
    } catch {
      setError('Could not dispatch OTP. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 6) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const res = await authService.verifyOtp(phone, otpCode);
      if (res.success && res.guardian) {
        if (mode === 'register') {
          // Save registered details
          const regRes = await authService.registerGuardian({
            name,
            phone,
            relationship,
            consentGranted: consent,
          });
          setGuardian(regRes.guardian);
        } else {
          setGuardian(res.guardian);
        }
        onClose();
      } else {
        setError(res.error || 'Invalid code.');
      }
    } catch {
      setError('Verification failed. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md bg-[#1c1815] border border-[#c3a47b]/30 rounded-3xl shadow-2xl p-6 sm:p-8 text-[#f7f4ee]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#c7beaf] hover:text-[#f7f4ee] hover:bg-[#26211d] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#c3a47b]/20 text-[#c3a47b] mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 id="auth-modal-title" className="text-2xl sm:text-3xl font-serif text-[#f7f4ee]">
            {mode === 'signin' ? 'Guardian Sign In' : 'Register as Guardian'}
          </h2>
          <p className="text-xs sm:text-sm font-serif text-[#c7beaf] mt-1">
            Secure, encrypted family verification via one-time code
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex bg-[#120f0d] p-1 rounded-xl mb-6 border border-white/5">
          <button
            type="button"
            onClick={() => { setMode('signin'); setStep('phone'); setError(null); }}
            className={`flex-1 py-2 text-xs font-sans-ui font-medium rounded-lg transition-colors ${
              mode === 'signin' ? 'bg-[#c3a47b] text-[#120f0d]' : 'text-[#c7beaf] hover:text-white'
            }`}
          >
            Sign In with OTP
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setStep('phone'); setError(null); }}
            className={`flex-1 py-2 text-xs font-sans-ui font-medium rounded-lg transition-colors ${
              mode === 'register' ? 'bg-[#c3a47b] text-[#120f0d]' : 'text-[#c7beaf] hover:text-white'
            }`}
          >
            New Guardian
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-red-200 text-xs font-sans-ui">
            {error}
          </div>
        )}

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] placeholder-stone-600 focus:outline-none focus:border-[#c3a47b] font-serif"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Relationship to Elder</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] focus:outline-none focus:border-[#c3a47b] font-serif"
                  >
                    <option value="Daughter">Daughter</option>
                    <option value="Son">Son</option>
                    <option value="Grandchild">Granddaughter / Grandson</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Caregiver">Primary Family Caregiver</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Mobile Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#c3a47b]">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] placeholder-stone-600 focus:outline-none focus:border-[#c3a47b] font-serif"
                />
              </div>
              <p className="text-[11px] text-stone-500 font-sans-ui mt-1">
                We will dispatch a simulated SMS OTP to verify ownership.
              </p>
            </div>

            {mode === 'register' && (
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs font-serif text-[#c7beaf]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded text-[#c3a47b] focus:ring-[#c3a47b]"
                  />
                  <span>
                    I confirm explicit consent to securely record voice reminders, store family photographs, and manage my parent's medication schedule under Smaran's privacy guidelines.
                  </span>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || (mode === 'register' && !consent)}
              className="w-full mt-4 py-3.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-base transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                'Dispatching One-Time Code...'
              ) : (
                <>
                  <span>Send One-Time Verification Code</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#c3a47b]/10 border border-[#c3a47b]/30 text-center">
              <p className="text-xs text-[#c3a47b] font-sans-ui font-medium">
                Simulated One-Time Password Generated
              </p>
              <div className="text-2xl font-mono font-bold tracking-widest text-[#f7f4ee] my-1">
                {generatedDemoOtp}
              </div>
              <button
                type="button"
                onClick={() => setOtpCode(generatedDemoOtp)}
                className="text-xs text-[#dfc8a7] underline hover:text-white font-sans-ui"
              >
                Autofill Demo Code ({generatedDemoOtp})
              </button>
            </div>

            <div>
              <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                Enter 6-Digit Code sent to {phone}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#c3a47b]">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 482910"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] tracking-widest text-center text-xl font-mono focus:outline-none focus:border-[#c3a47b]"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="flex-1 py-3 rounded-xl bg-[#120f0d] hover:bg-[#26211d] text-[#c7beaf] text-sm font-sans-ui border border-white/10"
              >
                Change Phone
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-[2] py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? 'Verifying...' : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Confirm & Sign In</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-[11px] font-sans-ui text-stone-500">
            Protected by end-to-end encryption. You can delete all recorded voices and memories at any time.
          </p>
        </div>
      </div>
    </div>
  );
};
