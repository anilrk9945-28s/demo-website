import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { X, Heart, Sparkles, Volume2 } from 'lucide-react';
import type { GeneratedVideo, Language } from '../types';

interface VideoPlayerModalProps {
  video: GeneratedVideo | null;
  patientName: string;
  language: Language;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  patientName,
  language,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Launch celebratory confetti burst on mount!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c3a47b', '#dfc8a7', '#7f9976', '#f7f4ee'],
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }

    // Auto-play video within 3 seconds as required by PRD F9
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch((e) => {
          console.warn('Autoplay caught:', e);
        });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [video]);

  const getCelebrationMessage = () => {
    switch (language) {
      case 'hi':
        return {
          title: `शाबाश ${patientName} जी!`,
          subtitle: 'आपने अपनी दवाई समय पर ले ली। आपके परिवार ने यह प्यारा वीडियो भेजा है:',
          closeBtn: 'वीडियो बंद करें (Done)',
        };
      case 'kn':
        return {
          title: `ಅದ್ಭುತ ${patientName} ಅವರೇ!`,
          subtitle: 'ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಔಷಧಿ ಸೇವಿಸಿದ್ದೀರಿ. ನಿಮ್ಮ ಕುಟುಂಬ ಕಳುಹಿಸಿದ ಪ್ರೀತಿಯ ವೀಡಿಯೊ:',
          closeBtn: 'ಮುಚ್ಚಿ (Done)',
        };
      case 'ta':
        return {
          title: `மிக நன்று ${patientName} அம்மா!`,
          subtitle: 'நீங்கள் சரியான நேரத்தில் மருந்து சாப்பிட்டீர்கள். இதோ உங்கள் குடும்பத்தின் காணொளி:',
          closeBtn: 'மூடுக (Done)',
        };
      case 'te':
        return {
          title: `చాలా బాగుంది ${patientName} గారు!`,
          subtitle: 'మీరు సమయానికి మందు వేసుకున్నారు. మీ కుటుంబం పంపిన ఆత్మీయ వీడియో:',
          closeBtn: 'ముగించు (Done)',
        };
      case 'en':
      default:
        return {
          title: `Well done, ${patientName}!`,
          subtitle: 'You confirmed taking your dose on time. Here is a sweet memory from your family:',
          closeBtn: 'Close Video (Done)',
        };
    }
  };

  const message = getCelebrationMessage();

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-reward-title"
    >
      <div className="relative w-full max-w-2xl bg-[#1c1815] border-2 border-[#c3a47b] rounded-3xl shadow-2xl overflow-hidden text-center flex flex-col">
        {/* Top header bar */}
        <div className="p-4 sm:p-6 bg-gradient-to-b from-[#2a221b] to-[#1c1815] border-b border-[#c3a47b]/20 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <span className="p-2.5 rounded-full bg-[#c3a47b]/20 text-[#c3a47b]">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <h2 id="video-reward-title" className="text-2xl sm:text-3xl font-serif font-bold text-[#f7f4ee]">
                {message.title}
              </h2>
              <p className="text-xs sm:text-sm font-sans-ui text-[#c3a47b]">
                {message.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-3 rounded-full bg-[#120f0d] text-[#c7beaf] hover:text-[#f7f4ee] hover:bg-[#26211d] border border-white/10 transition-colors"
            aria-label="Skip or close memory video"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Player or Fallback Card */}
        <div className="relative bg-black aspect-video flex items-center justify-center overflow-hidden">
          {video ? (
            <video
              ref={videoRef}
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              controls
              playsInline
              className="w-full h-full object-cover"
              onEnded={() => {
                // Video finished
              }}
            />
          ) : (
            // Warm text and photo fallback if no video generated yet
            <div className="p-8 text-center space-y-4 max-w-md">
              <div className="w-16 h-16 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] mx-auto flex items-center justify-center">
                <Heart className="w-8 h-8 fill-current text-[#c3a47b]" />
              </div>
              <h3 className="text-2xl font-serif text-[#f7f4ee]">
                "Maa, we are so proud of you!"
              </h3>
              <p className="text-sm font-serif text-[#c7beaf] leading-relaxed">
                Your adherence keeps our hearts at peace. Priya and little Kabir are sending you their warmest hugs and prayers from Bangalore.
              </p>
            </div>
          )}

          {video && (
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-sans-ui text-[#c3a47b] border border-[#c3a47b]/30 flex items-center gap-1.5 pointer-events-none">
              <Volume2 className="w-3.5 h-3.5" />
              <span>{video.title}</span>
            </div>
          )}
        </div>

        {/* Bottom Actions with Large Touch Target */}
        <div className="p-5 sm:p-6 bg-[#171412] border-t border-[#c3a47b]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left hidden sm:block">
            <p className="text-xs text-[#c7beaf] font-sans-ui">
              Memory delivered via Smaran AI Engine
            </p>
            <p className="text-[11px] text-stone-500 font-sans-ui">
              Theme: {video?.audioTheme || "Warm Family Album"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-lg transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            {message.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
