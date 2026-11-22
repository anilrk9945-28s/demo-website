import React, { useState, useRef } from 'react';
import { 
  Mic, 
  Square, 
  Trash2, 
  Play, 
  Volume2, 
  Save, 
  RefreshCw,
  Globe,
  HelpCircle
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { SUPPORTED_LANGUAGES, type Language } from '../../types';
import { ttsService } from '../../services/ttsService';

export const VoiceStudioView: React.FC = () => {
  const { 
    medicines, 
    voiceReminders, 
    saveVoiceReminder, 
    deleteVoiceReminder, 
    activePatientId, 
    patients 
  } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const patientMeds = medicines.filter((m) => m.patientId === activePatient?.id && m.isActive);

  const [selectedMedId, setSelectedMedId] = useState<string>(patientMeds[0]?.id || '');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(activePatient?.preferredLanguage || 'hi');
  const [recorderName, setRecorderName] = useState('Priya (Daughter)');
  const [customTranscript, setCustomTranscript] = useState('');

  // MediaRecorder states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedBase64, setRecordedBase64] = useState<string | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  // Existing voice reminder for current med and language
  const existingReminder = voiceReminders.find(
    (v) => v.medicineId === selectedMedId && v.language === selectedLanguage
  );

  const startRecording = async () => {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);

        // Convert to base64 for persistent localStorage
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          setRecordedBase64(reader.result as string);
        };

        // Stop all audio tracks to free up mic
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((sec) => sec + 1);
      }, 1000);
    } catch (err: any) {
      console.warn('Microphone permission denied or unavailable:', err);
      setMicError('Microphone permission not granted. You can still test with the simulated speech synthesis fallback.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const playRecordedPreview = () => {
    if (!recordedAudioUrl) return;

    if (isPlayingPreview && previewAudioRef.current) {
      previewAudioRef.current.pause();
      setIsPlayingPreview(false);
      return;
    }

    const audio = new Audio(recordedAudioUrl);
    previewAudioRef.current = audio;
    audio.play();
    setIsPlayingPreview(true);

    audio.onended = () => {
      setIsPlayingPreview(false);
    };
  };

  const handleSaveReminder = () => {
    if (!selectedMedId) return;

    const transcript = customTranscript.trim() || ttsService.getDefaultReminderText(activePatient?.name || 'Maa', selectedLanguage);

    saveVoiceReminder({
      medicineId: selectedMedId,
      patientId: activePatient?.id || 'p-201',
      language: selectedLanguage,
      audioBlobUrl: recordedAudioUrl || undefined,
      audioBase64: recordedBase64 || undefined,
      durationSeconds: recordingSeconds > 0 ? recordingSeconds : 12,
      recorderName: recorderName || 'Family Member',
      transcriptText: transcript,
      useFallbackTts: !recordedAudioUrl,
    });

    // Reset temporary state
    setRecordedAudioUrl(null);
    setRecordedBase64(null);
    setRecordingSeconds(0);
  };

  const testTtsFallback = () => {
    const text = customTranscript.trim() || ttsService.getDefaultReminderText(activePatient?.name || 'Maa', selectedLanguage);
    ttsService.speak(text, selectedLanguage);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Personalized Voice Reminder Studio
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Feature F5: Record reminders in your own family voice and mother tongue, with instant speech synthesis fallback.
          </p>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Medicine & Language Selection */}
        <div className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 space-y-5">
          <h3 className="text-xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#c3a47b]" />
            <span>1. Select Medicine & Language</span>
          </h3>

          <div>
            <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1.5">Medication Target</label>
            <select
              value={selectedMedId}
              onChange={(e) => setSelectedMedId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] focus:outline-none focus:border-[#c3a47b] font-serif text-sm"
            >
              {patientMeds.map((med) => (
                <option key={med.id} value={med.id}>
                  {med.name} ({med.dosage})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1.5">Mother Tongue / Language</label>
            <div className="grid grid-cols-1 gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSelectedLanguage(lang.code as Language)}
                  className={`p-3 rounded-xl text-left border text-sm font-sans-ui flex items-center justify-between transition-all ${
                    selectedLanguage === lang.code
                      ? 'bg-[#c3a47b]/20 border-[#c3a47b] text-[#f7f4ee] font-bold'
                      : 'bg-[#120f0d] border-white/5 text-[#c7beaf] hover:border-[#c3a47b]/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span>{lang.flag}</span>
                    <span>{lang.nativeName} ({lang.name})</span>
                  </div>
                  {voiceReminders.some(
                    (v) => v.medicineId === selectedMedId && v.language === lang.code
                  ) && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                      Recorded
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1.5">Family Member Recording</label>
            <input
              type="text"
              value={recorderName}
              onChange={(e) => setRecorderName(e.target.value)}
              placeholder="e.g. Priya (Daughter)"
              className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] text-sm font-serif focus:outline-none focus:border-[#c3a47b]"
            />
          </div>
        </div>

        {/* Center Column: Live In-Browser Recorder */}
        <div className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
              <Mic className="w-5 h-5 text-[#c3a47b]" />
              <span>2. Record in Browser</span>
            </h3>
            <p className="text-xs font-serif text-[#c7beaf] mt-1">
              Speak naturally as you would call {activePatient?.name || 'Maa'} on the phone.
            </p>
          </div>

          {micError && (
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs font-sans-ui">
              {micError}
            </div>
          )}

          {/* Big Recording Circle */}
          <div className="flex flex-col items-center justify-center py-6">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-32 h-32 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-2xl border-4 ${
                isRecording
                  ? 'bg-red-600 border-red-300 animate-pulse text-white'
                  : 'bg-[#261f19] hover:bg-[#332a22] border-[#c3a47b] text-[#c3a47b]'
              }`}
              aria-label={isRecording ? 'Stop recording voice' : 'Start recording voice'}
            >
              {isRecording ? (
                <>
                  <Square className="w-10 h-10 fill-current mb-1" />
                  <span className="text-xs font-mono font-bold tracking-wider">{recordingSeconds}s</span>
                </>
              ) : (
                <>
                  <Mic className="w-10 h-10 mb-1" />
                  <span className="text-xs font-sans-ui font-bold uppercase">Record Voice</span>
                </>
              )}
            </button>

            <p className="text-xs font-sans-ui text-[#c7beaf] mt-4">
              {isRecording
                ? 'Recording in progress... Click to finish'
                : 'Click mic to begin recording'}
            </p>
          </div>

          {/* Recorded Audio Preview Controls */}
          {recordedAudioUrl && (
            <div className="p-4 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 space-y-3">
              <div className="flex items-center justify-between text-xs font-sans-ui text-[#c3a47b]">
                <span>New Voice Clip ({recordingSeconds}s)</span>
                <span className="text-stone-400">Ready to save</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={playRecordedPreview}
                  className="flex-1 py-2.5 rounded-lg bg-[#c3a47b] text-[#120f0d] font-sans-ui font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isPlayingPreview ? 'Pause Audio' : 'Preview Recording'}</span>
                </button>
                <button
                  onClick={() => { setRecordedAudioUrl(null); setRecordedBase64(null); }}
                  className="px-3 py-2.5 rounded-lg bg-[#26211d] text-stone-400 hover:text-red-400 border border-white/5"
                  title="Discard recording"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <button
            onClick={handleSaveReminder}
            disabled={!selectedMedId}
            className="w-full py-3.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-base transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>Save Voice Reminder for {activePatient?.name || 'Maa'}</span>
          </button>
        </div>

        {/* Right Column: Transcript, Default Speech Fallback & Active Status */}
        <div className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 space-y-5">
          <h3 className="text-xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#c3a47b]" />
            <span>3. Speech Synthesis Fallback</span>
          </h3>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-sans-ui text-[#c7beaf]">Reminder Message Text</label>
              <button
                type="button"
                onClick={() => setCustomTranscript(ttsService.getDefaultReminderText(activePatient?.name || 'Maa', selectedLanguage))}
                className="text-[11px] text-[#c3a47b] hover:underline flex items-center gap-1 font-sans-ui"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to Default</span>
              </button>
            </div>
            <textarea
              rows={4}
              value={customTranscript || ttsService.getDefaultReminderText(activePatient?.name || 'Maa', selectedLanguage)}
              onChange={(e) => setCustomTranscript(e.target.value)}
              className="w-full p-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] text-sm font-serif focus:outline-none focus:border-[#c3a47b]"
            />
          </div>

          <button
            onClick={testTtsFallback}
            className="w-full py-2.5 rounded-xl bg-[#26211d] hover:bg-[#332a22] text-[#c3a47b] border border-[#c3a47b]/30 font-sans-ui text-xs font-semibold flex items-center justify-center gap-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>Test Text-to-Speech ({selectedLanguage.toUpperCase()})</span>
          </button>

          {/* Active Reminder Status Card */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs font-sans-ui text-stone-400 uppercase tracking-widest mb-3">
              Currently Active Reminder
            </p>
            {existingReminder ? (
              <div className="p-4 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-serif font-bold text-[#f7f4ee]">
                    {existingReminder.recorderName}
                  </span>
                  <span className="text-xs text-[#c3a47b] font-mono">
                    {existingReminder.durationSeconds}s · {existingReminder.language.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs font-serif text-[#c7beaf] line-clamp-2">
                  "{existingReminder.transcriptText}"
                </p>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => {
                      if (existingReminder.audioBlobUrl || existingReminder.audioBase64) {
                        const a = new Audio(existingReminder.audioBlobUrl || existingReminder.audioBase64);
                        a.play();
                      } else {
                        ttsService.speak(existingReminder.transcriptText, existingReminder.language);
                      }
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[#c3a47b]/20 text-[#c3a47b] hover:bg-[#c3a47b]/30 flex items-center gap-1 font-sans-ui"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Listen</span>
                  </button>
                  <button
                    onClick={() => deleteVoiceReminder(existingReminder.id)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-red-950/40 text-red-300 hover:bg-red-900/50 flex items-center gap-1 font-sans-ui ml-auto"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#120f0d] border border-white/5 text-center text-xs font-sans-ui text-stone-500">
                No custom voice recorded for this language yet. The app will use speech synthesis fallback until you record one.
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-[#120f0d]/60 border border-white/5 flex items-start gap-2 text-xs text-stone-400 font-serif">
            <HelpCircle className="w-4 h-4 text-[#c3a47b] flex-shrink-0 mt-0.5" />
            <span>
              Loved one's voices increase elder medication compliance by up to 40% compared to standard generic beeps.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
