import type { Language } from '../types';

/**
 * TextToSpeechService Interface & Implementation
 * 
 * PRODUCTION PLUG-IN GUIDE:
 * To integrate with real neural voice synthesis:
 * 1. Google Cloud Text-to-Speech API (Neural2 voices for hi-IN, kn-IN, ta-IN, te-IN, en-IN)
 * 2. ElevenLabs Voice Cloning API (Voice cloning from a 1-minute family voice sample)
 * 3. Azure Cognitive Services Speech (Multilingual neural voice gallery)
 */
export interface ITextToSpeechService {
  speak(text: string, language: Language, onEnd?: () => void): void;
  stop(): void;
  isSpeaking(): boolean;
  getDefaultReminderText(patientName: string, language: Language): string;
}

const LANGUAGE_BCP47: Record<Language, string[]> = {
  en: ['en-IN', 'en-US', 'en-GB'],
  hi: ['hi-IN', 'hi'],
  kn: ['kn-IN', 'kn'],
  ta: ['ta-IN', 'ta'],
  te: ['te-IN', 'te'],
};

class TextToSpeechService implements ITextToSpeechService {
  private synth: SpeechSynthesis | null = null;
  public currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  getDefaultReminderText(patientName: string, language: Language): string {
    switch (language) {
      case 'hi':
        return `नमस्ते ${patientName} जी, आपकी दवाई का समय हो गया है। कृपया समय पर दवाई लें और पानी पिएं। हम सब आपसे बहुत प्यार करते हैं!`;
      case 'kn':
        return `ನಮಸ್ಕಾರ ${patientName} ಅವರೇ, ನಿಮ್ಮ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯವಾಯಿತು. ದಯವಿಟ್ಟು ನೀರು ಕುಡಿದು ಮಾತ್ರೆ ಸೇವಿಸಿ. ನಿಮ್ಮ ಆರೋಗ್ಯ ನಮ್ಮ ಆನಂದ!`;
      case 'ta':
        return `வணக்கம் ${patientName} அம்மா, உங்கள் மருந்து உட்கொள்ளும் நேரம் வந்துவிட்டது. தயவுசெய்து தவறாமல் மருந்து எடுத்துக்கொள்ளுங்கள்!`;
      case 'te':
        return `నమస్కారం ${patientName} గారు, మీ మందులు వేసుకునే సమయం అయింది. దయచేసి సమయానికి మందు వేసుకోండి!`;
      case 'en':
      default:
        return `Namaste ${patientName}, it is time for your scheduled medicine. Please take your tablet with warm water. Your family loves you!`;
    }
  }

  speak(text: string, language: Language, onEnd?: () => void): void {
    if (!this.synth) {
      console.warn('Speech synthesis not supported in this browser.');
      if (onEnd) onEnd();
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance = utterance;

    // Elders benefit from slightly slower, clearer speech rate
    utterance.rate = 0.88;
    utterance.pitch = 1.05;

    // Pick best available voice matching requested language
    const voices = this.synth.getVoices();
    const targetCodes = LANGUAGE_BCP47[language] || ['en-IN', 'en-US'];

    const matchedVoice = voices.find((v) =>
      targetCodes.some((code) => v.lang.toLowerCase().includes(code.toLowerCase()))
    );

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }
}

export const ttsService = new TextToSpeechService();
