import { create } from 'zustand';
import type {
  Guardian,
  Patient,
  Medicine,
  MedicationSchedule,
  VoiceReminder,
  MemoryItem,
  GeneratedVideo,
  DoseRecord,
  CaregiverAlert,
  AlertSettings,
  Language,
} from '../types';
import { storageService } from '../services/storageService';
import { notificationService } from '../services/notificationService';
import { videoGenerationService } from '../services/videoGenerationService';
import { ttsService } from '../services/ttsService';

interface AppState {
  // Core Entities
  guardian: Guardian;
  patients: Patient[];
  activePatientId: string;
  medicines: Medicine[];
  schedules: MedicationSchedule[];
  voiceReminders: VoiceReminder[];
  memories: MemoryItem[];
  videos: GeneratedVideo[];
  doses: DoseRecord[];
  alerts: CaregiverAlert[];
  alertSettings: AlertSettings;
  currentLanguage: Language;

  // Active / Simulated Dose in Patient Mode
  activeDose: {
    doseId: string;
    medicine: Medicine;
    schedule: MedicationSchedule;
    voiceReminder?: VoiceReminder;
    isSimulated: boolean;
    scheduledAt: string;
  } | null;

  // Video playback modal state
  activeVideoReward: GeneratedVideo | null;
  lastVideoIndex: number;

  // Actions - Guardian & Auth
  setGuardian: (guardian: Guardian) => void;
  updateConsent: (consent: boolean) => void;

  // Actions - Patient
  setActivePatientId: (id: string) => void;
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  setLanguage: (lang: Language) => void;

  // Actions - Medicines (Safe delete preserves past history!)
  addMedicine: (medicine: Omit<Medicine, 'id' | 'createdAt'>, scheduleTimes: Array<{ time: string; label: string; mealRelation: MedicationSchedule['mealRelation'] }>) => void;
  updateMedicine: (id: string, updates: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void; // Soft deletes

  // Actions - Schedules
  addSchedule: (schedule: Omit<MedicationSchedule, 'id'>) => void;
  updateSchedule: (id: string, updates: Partial<MedicationSchedule>) => void;
  deleteSchedule: (id: string) => void;

  // Actions - Voice Reminders
  saveVoiceReminder: (reminder: Omit<VoiceReminder, 'id' | 'recordedAt'>) => void;
  deleteVoiceReminder: (id: string) => void;

  // Actions - Memories & Video Generation
  addMemory: (memory: Omit<MemoryItem, 'id' | 'createdAt'>) => void;
  deleteMemory: (id: string) => void;
  startVideoGeneration: (memoryIds: string[], title: string, theme: string) => Promise<string>;
  approveVideo: (id: string, approved: boolean) => void;
  regenerateVideo: (id: string) => Promise<string>;
  deleteVideo: (id: string) => void;
  closeVideoReward: () => void;

  // Actions - Dose & Adherence
  simulateDoseNow: (medicineId?: string) => void;
  clearActiveDose: () => void;
  confirmDoseTaken: (doseId: string) => void;
  confirmDoseMissed: (doseId: string, reason?: string) => void;
  triggerUnconfirmedTimeout: (doseId: string) => void;

  // Actions - Alerts
  markAlertAsRead: (alertId: string) => void;
  clearAllAlerts: () => void;
  updateAlertSettings: (settings: Partial<AlertSettings>) => void;

  // Calculated Getters
  getActivePatient: () => Patient | undefined;
  getAdherenceRate: () => number;
  getTodayPendingDosesCount: () => number;
  refreshState: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  guardian: storageService.getGuardian(),
  patients: storageService.getPatients(),
  activePatientId: storageService.getActivePatientId(),
  medicines: storageService.getMedicines(),
  schedules: storageService.getSchedules(),
  voiceReminders: storageService.getVoiceReminders(),
  memories: storageService.getMemories(),
  videos: storageService.getVideos(),
  doses: storageService.getDoses(),
  alerts: storageService.getAlerts(),
  alertSettings: storageService.getAlertSettings(),
  currentLanguage: 'hi', // default to Hindi matching initial patient Savitri Devi
  activeDose: null,
  activeVideoReward: null,
  lastVideoIndex: 0,

  refreshState: () => {
    set({
      guardian: storageService.getGuardian(),
      patients: storageService.getPatients(),
      activePatientId: storageService.getActivePatientId(),
      medicines: storageService.getMedicines(),
      schedules: storageService.getSchedules(),
      voiceReminders: storageService.getVoiceReminders(),
      memories: storageService.getMemories(),
      videos: storageService.getVideos(),
      doses: storageService.getDoses(),
      alerts: storageService.getAlerts(),
      alertSettings: storageService.getAlertSettings(),
    });
  },

  setGuardian: (guardian) => {
    storageService.saveGuardian(guardian);
    set({ guardian });
  },

  updateConsent: (consent) => {
    const updated = { ...get().guardian, consentGranted: consent };
    storageService.saveGuardian(updated);
    set({ guardian: updated });
  },

  setActivePatientId: (id) => {
    storageService.setActivePatientId(id);
    const targetPatient = get().patients.find((p) => p.id === id);
    set({
      activePatientId: id,
      currentLanguage: targetPatient?.preferredLanguage || 'en',
    });
  },

  addPatient: (patientData) => {
    const newPatient: Patient = {
      ...patientData,
      id: `p-${Date.now()}`,
    };
    const updated = [...get().patients, newPatient];
    storageService.savePatients(updated);
    set({ patients: updated, activePatientId: newPatient.id, currentLanguage: newPatient.preferredLanguage });
  },

  updatePatient: (id, updates) => {
    const updated = get().patients.map((p) => (p.id === id ? { ...p, ...updates } : p));
    storageService.savePatients(updated);
    set({ patients: updated });
  },

  deletePatient: (id) => {
    const updated = get().patients.filter((p) => p.id !== id);
    storageService.savePatients(updated);
    const newActiveId = updated[0]?.id || '';
    set({ patients: updated, activePatientId: newActiveId });
  },

  setLanguage: (lang) => {
    set({ currentLanguage: lang });
    // Also update preferred language of active patient
    const activePatient = get().getActivePatient();
    if (activePatient) {
      get().updatePatient(activePatient.id, { preferredLanguage: lang });
    }
  },

  addMedicine: (medicineData, scheduleTimes) => {
    const medicineId = `m-${Date.now()}`;
    const newMedicine: Medicine = {
      ...medicineData,
      id: medicineId,
      createdAt: new Date().toISOString(),
    };
    const updatedMeds = [...get().medicines, newMedicine];
    storageService.saveMedicines(updatedMeds);

    const newSchedules: MedicationSchedule[] = scheduleTimes.map((st, idx) => ({
      id: `s-${Date.now()}-${idx}`,
      medicineId,
      patientId: medicineData.patientId,
      time: st.time,
      label: st.label,
      mealRelation: st.mealRelation,
      daysOfWeek: [],
      isActive: true,
    }));

    const updatedSchedules = [...get().schedules, ...newSchedules];
    storageService.saveSchedules(updatedSchedules);

    set({ medicines: updatedMeds, schedules: updatedSchedules });
  },

  updateMedicine: (id, updates) => {
    // Note: Edits apply to future doses; past dose records are untouched
    const updated = get().medicines.map((m) => (m.id === id ? { ...m, ...updates } : m));
    storageService.saveMedicines(updated);
    set({ medicines: updated });
  },

  deleteMedicine: (id) => {
    // Soft delete to strictly preserve past dose history!
    const updated = get().medicines.map((m) =>
      m.id === id ? { ...m, isActive: false, deletedAt: new Date().toISOString() } : m
    );
    storageService.saveMedicines(updated);
    set({ medicines: updated });
  },

  addSchedule: (scheduleData) => {
    const newSchedule: MedicationSchedule = {
      ...scheduleData,
      id: `s-${Date.now()}`,
    };
    const updated = [...get().schedules, newSchedule];
    storageService.saveSchedules(updated);
    set({ schedules: updated });
  },

  updateSchedule: (id, updates) => {
    const updated = get().schedules.map((s) => (s.id === id ? { ...s, ...updates } : s));
    storageService.saveSchedules(updated);
    set({ schedules: updated });
  },

  deleteSchedule: (id) => {
    const updated = get().schedules.filter((s) => s.id !== id);
    storageService.saveSchedules(updated);
    set({ schedules: updated });
  },

  saveVoiceReminder: (reminderData) => {
    const reminderId = `v-${Date.now()}`;
    const newReminder: VoiceReminder = {
      ...reminderData,
      id: reminderId,
      recordedAt: new Date().toISOString(),
    };
    // Replace any existing reminder for this medicine + language or append
    const existingFiltered = get().voiceReminders.filter(
      (v) => !(v.medicineId === newReminder.medicineId && v.language === newReminder.language)
    );
    const updated = [newReminder, ...existingFiltered];
    storageService.saveVoiceReminders(updated);
    set({ voiceReminders: updated });
  },

  deleteVoiceReminder: (id) => {
    const updated = get().voiceReminders.filter((v) => v.id !== id);
    storageService.saveVoiceReminders(updated);
    set({ voiceReminders: updated });
  },

  addMemory: (memoryData) => {
    const newMemory: MemoryItem = {
      ...memoryData,
      id: `mem-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newMemory, ...get().memories];
    storageService.saveMemories(updated);
    set({ memories: updated });
  },

  deleteMemory: (id) => {
    const updated = get().memories.filter((m) => m.id !== id);
    storageService.saveMemories(updated);
    set({ memories: updated });
  },

  startVideoGeneration: async (memoryIds, title, theme) => {
    const activePatient = get().getActivePatient();
    const lang = activePatient?.preferredLanguage || get().currentLanguage;
    const patientId = activePatient?.id || 'p-201';

    const videoId = await videoGenerationService.startGeneration(
      patientId,
      memoryIds,
      title,
      lang,
      theme
    );

    // Refresh store when progress updates
    videoGenerationService.onProgress(videoId, () => {
      set({ videos: storageService.getVideos() });
    });

    set({ videos: storageService.getVideos() });
    return videoId;
  },

  approveVideo: (id, approved) => {
    videoGenerationService.approveVideo(id, approved);
    set({ videos: storageService.getVideos() });
  },

  regenerateVideo: async (id) => {
    const newId = await videoGenerationService.regenerateVideo(id);
    videoGenerationService.onProgress(newId, () => {
      set({ videos: storageService.getVideos() });
    });
    set({ videos: storageService.getVideos() });
    return newId;
  },

  deleteVideo: (id) => {
    videoGenerationService.deleteVideo(id);
    set({ videos: storageService.getVideos() });
  },

  closeVideoReward: () => {
    set({ activeVideoReward: null });
  },

  simulateDoseNow: (targetMedicineId) => {
    const activePatient = get().getActivePatient();
    if (!activePatient) return;

    const availableMeds = get().medicines.filter(
      (m) => m.patientId === activePatient.id && m.isActive && !m.deletedAt
    );
    if (availableMeds.length === 0) return;

    const med = targetMedicineId
      ? availableMeds.find((m) => m.id === targetMedicineId) || availableMeds[0]
      : availableMeds[0];

    const sched =
      get().schedules.find((s) => s.medicineId === med.id && s.isActive) || {
        id: `s-sim-${Date.now()}`,
        medicineId: med.id,
        patientId: activePatient.id,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
        label: 'Current Demo Dose',
        mealRelation: 'after_meal' as const,
        daysOfWeek: [],
        isActive: true,
      };

    const reminder = get().voiceReminders.find(
      (v) => v.medicineId === med.id && v.language === activePatient.preferredLanguage
    );

    const doseId = `dose-${Date.now()}`;

    set({
      activeDose: {
        doseId,
        medicine: med,
        schedule: sched,
        voiceReminder: reminder,
        isSimulated: true,
        scheduledAt: new Date().toISOString(),
      },
      currentLanguage: activePatient.preferredLanguage,
    });
  },

  clearActiveDose: () => {
    ttsService.stop();
    set({ activeDose: null });
  },

  confirmDoseTaken: (doseId) => {
    ttsService.stop();
    const active = get().activeDose;
    const activePatient = get().getActivePatient();

    // Rotate through approved videos for this patient
    const patientVideos = get().videos.filter(
      (v) => v.patientId === (activePatient?.id || 'p-201') && v.isApproved && v.status === 'ready'
    );

    let selectedVideo: GeneratedVideo | null = null;
    if (patientVideos.length > 0) {
      const nextIndex = get().lastVideoIndex % patientVideos.length;
      selectedVideo = patientVideos[nextIndex];
      set({ lastVideoIndex: nextIndex + 1 });
    }

    const newDoseRecord: DoseRecord = {
      id: doseId,
      medicineId: active?.medicine.id || 'm-301',
      scheduleId: active?.schedule.id || 's-401',
      patientId: activePatient?.id || 'p-201',
      scheduledTime: active?.scheduledAt || new Date().toISOString(),
      status: 'taken',
      actualTime: new Date().toISOString(),
      voiceReminderId: active?.voiceReminder?.id,
      videoDeliveredId: selectedVideo?.id,
      alertTriggered: false,
    };

    const updatedDoses = [newDoseRecord, ...get().doses];
    storageService.saveDoses(updatedDoses);

    set({
      doses: updatedDoses,
      activeDose: null,
      activeVideoReward: selectedVideo,
    });
  },

  confirmDoseMissed: (doseId, reason) => {
    ttsService.stop();
    const active = get().activeDose;
    const activePatient = get().getActivePatient();

    const newDoseRecord: DoseRecord = {
      id: doseId,
      medicineId: active?.medicine.id || 'm-301',
      scheduleId: active?.schedule.id || 's-401',
      patientId: activePatient?.id || 'p-201',
      scheduledTime: active?.scheduledAt || new Date().toISOString(),
      status: 'missed',
      actualTime: new Date().toISOString(),
      voiceReminderId: active?.voiceReminder?.id,
      alertTriggered: true,
      notes: reason || 'Patient reported missed on mobile tablet.',
    };

    const updatedDoses = [newDoseRecord, ...get().doses];
    storageService.saveDoses(updatedDoses);

    // Trigger immediate Caregiver Alert (SMS + push notification log)
    notificationService.dispatchAlert(
      activePatient?.name || 'Elder',
      active?.schedule.label || 'Scheduled Dose',
      'missed',
      activePatient?.id || 'p-201',
      doseId
    );

    // CRUCIAL RULE: Never play video on Missed!
    set({
      doses: updatedDoses,
      activeDose: null,
      activeVideoReward: null,
      alerts: storageService.getAlerts(),
    });
  },

  triggerUnconfirmedTimeout: (doseId) => {
    const active = get().activeDose;
    const activePatient = get().getActivePatient();

    notificationService.dispatchAlert(
      activePatient?.name || 'Elder',
      active?.schedule.label || 'Scheduled Dose',
      'unconfirmed_timeout',
      activePatient?.id || 'p-201',
      doseId
    );

    set({ alerts: storageService.getAlerts() });
  },

  markAlertAsRead: (alertId) => {
    notificationService.markAsRead(alertId);
    set({ alerts: storageService.getAlerts() });
  },

  clearAllAlerts: () => {
    notificationService.clearAllAlerts();
    set({ alerts: [] });
  },

  updateAlertSettings: (newSettings) => {
    const updated = { ...get().alertSettings, ...newSettings };
    storageService.saveAlertSettings(updated);
    set({ alertSettings: updated });
  },

  getActivePatient: () => {
    return get().patients.find((p) => p.id === get().activePatientId) || get().patients[0];
  },

  getAdherenceRate: () => {
    const activePatient = get().getActivePatient();
    if (!activePatient) return 100;

    const patientDoses = get().doses.filter((d) => d.patientId === activePatient.id);
    if (patientDoses.length === 0) return 100;

    const taken = patientDoses.filter((d) => d.status === 'taken').length;
    return Math.round((taken / patientDoses.length) * 100);
  },

  getTodayPendingDosesCount: () => {
    const activePatient = get().getActivePatient();
    if (!activePatient) return 0;
    const activeMeds = get().medicines.filter((m) => m.patientId === activePatient.id && m.isActive && !m.deletedAt);
    return activeMeds.length;
  },
}));
