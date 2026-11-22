import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Square } from 'lucide-react';
import { ttsService } from '../services/ttsService';
import type { Language, VoiceReminder } from '../types';

interface AudioVoicePlayerProps {
  voiceReminder?: VoiceReminder;
  fallbackText?: string;
  language: Language;
  patientName: string;
  autoPlay?: boolean;
  onEnded?: () => void;
  largeButton?: boolean;
}

export const AudioVoicePlayer: React.FC<AudioVoicePlayerProps> = ({
  voiceReminder,
  fallbackText,
  language,
  patientName,
  autoPlay = false,
  onEnded,
  largeButton = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    let audio: HTMLAudioElement | null = null;

    if (voiceReminder?.audioBlobUrl || voiceReminder?.audioBase64) {
      audio = new Audio(voiceReminder.audioBlobUrl || voiceReminder.audioBase64);
      audio.onended = () => {
        setIsPlaying(false);
        if (onEnded) onEnded();
      };
      audio.onerror = () => {
        setIsPlaying(false);
      };
      setAudioElement(audio);
    }

    if (autoPlay) {
      handlePlay();
    }

    return () => {
      if (audio) {
        audio.pause();
      }
      ttsService.stop();
    };
  }, [voiceReminder, language]);

  const handlePlay = () => {
    if (isPlaying) {
      handleStop();
      return;
    }

    setIsPlaying(true);

    if (audioElement && !voiceReminder?.useFallbackTts) {
      audioElement.currentTime = 0;
      audioElement
        .play()
        .then(() => setIsPlaying(true))
        .catch((e) => {
          console.warn('Audio element play blocked, falling back to TTS:', e);
          playTts();
        });
    } else {
      playTts();
    }
  };

  const playTts = () => {
    const speechText =
      voiceReminder?.transcriptText ||
      fallbackText ||
      ttsService.getDefaultReminderText(patientName, language);

    ttsService.speak(speechText, language, () => {
      setIsPlaying(false);
      if (onEnded) onEnded();
    });
  };

  const handleStop = () => {
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
    }
    ttsService.stop();
    setIsPlaying(false);
  };

  if (largeButton) {
    return (
      <button
        onClick={handlePlay}
        className={`w-full py-5 px-6 rounded-2xl flex items-center justify-center gap-4 transition-all duration-200 border-2 ${
          isPlaying
            ? 'bg-[#c3a47b] text-[#120f0d] border-[#dfc8a7] shadow-xl scale-[1.02]'
            : 'bg-[#1c1815] text-[#f7f4ee] hover:bg-[#26211d] border-[#c3a47b]/40 hover:border-[#c3a47b]'
        }`}
        aria-label={isPlaying ? 'Stop listening to voice reminder' : 'Listen to loved one voice reminder'}
      >
        {isPlaying ? (
          <>
            <Square className="w-8 h-8 fill-current" />
            <div className="text-left">
              <span className="block text-2xl font-serif font-bold">
                {language === 'hi' ? 'आवाज़ रोकें' : language === 'kn' ? 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' : 'Stop Audio'}
              </span>
              <span className="text-sm font-sans-ui opacity-90">
                {voiceReminder?.recorderName || "Family Member"}
              </span>
            </div>
            {/* Animated sound bars */}
            <div className="flex items-center gap-1 ml-auto h-8">
              <span className="w-1.5 bg-[#120f0d] rounded-full animate-bounce [animation-delay:0ms] h-6"></span>
              <span className="w-1.5 bg-[#120f0d] rounded-full animate-bounce [animation-delay:150ms] h-8"></span>
              <span className="w-1.5 bg-[#120f0d] rounded-full animate-bounce [animation-delay:300ms] h-5"></span>
              <span className="w-1.5 bg-[#120f0d] rounded-full animate-bounce [animation-delay:450ms] h-7"></span>
            </div>
          </>
        ) : (
          <>
            <Volume2 className="w-8 h-8 text-[#c3a47b]" />
            <div className="text-left">
              <span className="block text-2xl font-serif font-semibold text-[#f7f4ee]">
                {language === 'hi'
                  ? '🔊 अपनों की आवाज़ सुनें'
                  : language === 'kn'
                  ? '🔊 ಪ್ರೀತಿಯ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ'
                  : language === 'ta'
                  ? '🔊 அன்பான குரலைக் கேட்க'
                  : language === 'te'
                  ? '🔊 ఆత్మీయుల గొంతులో వినండి'
                  : '🔊 Listen to Voice Reminder'}
              </span>
              <span className="text-sm font-sans-ui text-[#c7beaf]">
                {voiceReminder?.recorderName
                  ? `Recorded by ${voiceReminder.recorderName}`
                  : 'Spoken in loved one’s mother tongue'}
              </span>
            </div>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        onClick={handlePlay}
        className={`px-3 py-1.5 rounded-lg text-xs font-sans-ui flex items-center gap-2 transition-all ${
          isPlaying
            ? 'bg-[#c3a47b] text-[#120f0d] font-semibold'
            : 'bg-[#1c1815] text-[#c3a47b] hover:bg-[#26211d] border border-[#c3a47b]/30'
        }`}
        aria-label={isPlaying ? 'Stop voice' : 'Play voice'}
      >
        {isPlaying ? (
          <>
            <VolumeX className="w-3.5 h-3.5" />
            <span>Stop ({voiceReminder?.recorderName || 'TTS'})</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{voiceReminder ? `Play ${voiceReminder.recorderName}` : 'Preview Voice'}</span>
          </>
        )}
      </button>
    </div>
  );
};
