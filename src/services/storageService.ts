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
} from '../types';

const STORAGE_KEYS = {
  GUARDIAN: 'smaran_guardian',
  PATIENTS: 'smaran_patients',
  ACTIVE_PATIENT_ID: 'smaran_active_patient_id',
  MEDICINES: 'smaran_medicines',
  SCHEDULES: 'smaran_schedules',
  VOICE_REMINDERS: 'smaran_voice_reminders',
  MEMORIES: 'smaran_memories',
  VIDEOS: 'smaran_videos',
  DOSES: 'smaran_doses',
  ALERTS: 'smaran_alerts',
  ALERT_SETTINGS: 'smaran_alert_settings',
  SIMULATED_ACTIVE_DOSE: 'smaran_simulated_dose',
};

// Seed Data
const SEED_GUARDIAN: Guardian = {
  id: 'g-101',
  name: 'Priya Sharma',
  phone: '+91 98765 43210',
  email: 'priya.sharma@example.com',
  relationship: 'Daughter',
  isLoggedIn: true,
  consentGranted: true,
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
};

const SEED_PATIENTS: Patient[] = [
  {
    id: 'p-201',
    name: 'Savitri Devi',
    phone: '+91 98111 22334',
    email: 'savitri.care@example.com',
    preferredLanguage: 'hi',
    guardianId: 'g-101',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    dateOfBirth: '1954-08-15',
    notes: 'Takes morning walk in garden, prefers lukewarm water with tablets.',
  },
  {
    id: 'p-202',
    name: 'Ranganathan Swamy',
    phone: '+91 98440 55667',
    preferredLanguage: 'kn',
    guardianId: 'g-101',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    dateOfBirth: '1950-03-22',
    notes: 'Enjoys classical Carnatic music, prefers reminders in Kannada.',
  }
];

const SEED_MEDICINES: Medicine[] = [
  {
    id: 'm-301',
    patientId: 'p-201',
    name: 'Metformin 500mg',
    purpose: 'Blood sugar balance after breakfast',
    dosage: '1 tablet',
    instructions: 'Take 15 minutes after breakfast with warm water',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    durationDays: 365,
    isActive: true,
    colorTag: '#7f9976',
    createdAt: '2026-01-01T08:00:00Z',
  },
  {
    id: 'm-302',
    patientId: 'p-201',
    name: 'Amlodipine 5mg',
    purpose: 'Blood pressure regulation',
    dosage: '1 tablet',
    instructions: 'Take after lunch',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    durationDays: 365,
    isActive: true,
    colorTag: '#c3a47b',
    createdAt: '2026-01-01T08:00:00Z',
  },
  {
    id: 'm-303',
    patientId: 'p-201',
    name: 'Neurobion Forte',
    purpose: 'Nerve health and vital vitamin B complex',
    dosage: '1 tablet',
    instructions: 'Take after dinner before sleeping',
    startDate: '2026-02-01',
    durationDays: 180,
    isActive: true,
    colorTag: '#d97757',
    createdAt: '2026-02-01T08:00:00Z',
  }
];

const SEED_SCHEDULES: MedicationSchedule[] = [
  {
    id: 's-401',
    medicineId: 'm-301',
    patientId: 'p-201',
    time: '08:30',
    label: 'Morning Dose',
    mealRelation: 'after_meal',
    daysOfWeek: [],
    isActive: true,
  },
  {
    id: 's-402',
    medicineId: 'm-302',
    patientId: 'p-201',
    time: '13:30',
    label: 'Afternoon Dose',
    mealRelation: 'after_meal',
    daysOfWeek: [],
    isActive: true,
  },
  {
    id: 's-403',
    medicineId: 'm-303',
    patientId: 'p-201',
    time: '20:30',
    label: 'Night Dose',
    mealRelation: 'after_meal',
    daysOfWeek: [],
    isActive: true,
  }
];

const SEED_VOICE_REMINDERS: VoiceReminder[] = [
  {
    id: 'v-501',
    medicineId: 'm-301',
    patientId: 'p-201',
    language: 'hi',
    durationSeconds: 14,
    recorderName: 'Priya (Daughter)',
    recordedAt: '2026-11-20T10:15:00Z',
    transcriptText: 'नमस्ते माँ! सुबह की चाय के बाद शुगर वाली गोली ले लीजिए। कबीर स्कूल से आते ही आपको कॉल करेगा। पानी पीकर आराम करें!',
    useFallbackTts: false,
  },
  {
    id: 'v-502',
    medicineId: 'm-302',
    patientId: 'p-201',
    language: 'hi',
    durationSeconds: 12,
    recorderName: 'Priya (Daughter)',
    recordedAt: '2026-11-20T10:16:00Z',
    transcriptText: 'माँ, दोपहर का खाना हो गया? बीपी की गोली ले लीजिए। शाम को आपकी पसंद की खिचड़ी बनाएंगे!',
    useFallbackTts: false,
  },
  {
    id: 'v-503',
    medicineId: 'm-303',
    patientId: 'p-201',
    language: 'hi',
    durationSeconds: 10,
    recorderName: 'Kabir (Grandson)',
    recordedAt: '2026-11-20T10:18:00Z',
    transcriptText: 'दादी जी! रात की विटामिन वाली दवाई ले लीजिए और अच्छी नींद सोइए। गुड नाईट!',
    useFallbackTts: false,
  }
];

const SEED_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-601',
    patientId: 'p-201',
    title: 'Maa 70th Birthday Celebration',
    description: 'All grandchildren gathered at Lucknow home, cutting Maa favorite mango cake.',
    photoUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
    year: '2025',
    tags: ['Family', 'Birthday', 'Celebration'],
    createdAt: '2026-01-10T14:00:00Z',
  },
  {
    id: 'mem-602',
    patientId: 'p-201',
    title: 'Kabir First Annual Day Speech',
    description: 'Kabir won first prize in storytelling and dedicated his medal to Dadi.',
    photoUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80',
    year: '2025',
    tags: ['Grandchildren', 'School', 'Pride'],
    createdAt: '2026-02-15T12:00:00Z',
  },
  {
    id: 'mem-603',
    patientId: 'p-201',
    title: 'Diwali Lights on the Verandah',
    description: 'Maa teaching the kids how to arrange oil diyas and make rice flour rangoli.',
    photoUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
    year: '2024',
    tags: ['Festivals', 'Heritage', 'Love'],
    createdAt: '2026-03-01T09:00:00Z',
  },
  {
    id: 'mem-604',
    patientId: 'p-201',
    title: 'Morning in the Rose Garden',
    description: 'Savitri Devi watering her prized jasmine and hibiscus plants at sunrise.',
    photoUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    year: '2026',
    tags: ['Garden', 'Peace', 'Nature'],
    createdAt: '2026-04-12T07:30:00Z',
  }
];

const SEED_VIDEOS: GeneratedVideo[] = [
  {
    id: 'vid-701',
    patientId: 'p-201',
    title: 'Grandkids Love & 70th Milestone Memories',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
    durationSeconds: 15,
    status: 'ready',
    progress: 100,
    memoriesUsed: ['mem-601', 'mem-602'],
    isApproved: true,
    language: 'hi',
    createdAt: '2026-11-20T11:00:00Z',
    audioTheme: 'Nostalgic Acoustic Guitar & Warm Sitar',
  },
  {
    id: 'vid-702',
    patientId: 'p-201',
    title: 'Diwali Verandah & Garden Flowers',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
    durationSeconds: 15,
    status: 'ready',
    progress: 100,
    memoriesUsed: ['mem-603', 'mem-604'],
    isApproved: true,
    language: 'hi',
    createdAt: '2026-11-21T09:30:00Z',
    audioTheme: 'Gentle Flute & Strings',
  }
];

const SEED_DOSES: DoseRecord[] = [
  {
    id: 'dose-801',
    medicineId: 'm-301',
    scheduleId: 's-401',
    patientId: 'p-201',
    scheduledTime: '2026-11-22T08:30:00',
    status: 'taken',
    actualTime: '2026-11-22T08:32:15',
    voiceReminderId: 'v-501',
    videoDeliveredId: 'vid-701',
    alertTriggered: false,
    notes: 'Confirmed in 2 minutes',
  },
  {
    id: 'dose-802',
    medicineId: 'm-302',
    scheduleId: 's-402',
    patientId: 'p-201',
    scheduledTime: '2026-11-21T13:30:00',
    status: 'taken',
    actualTime: '2026-11-21T13:35:40',
    voiceReminderId: 'v-502',
    videoDeliveredId: 'vid-702',
    alertTriggered: false,
  },
  {
    id: 'dose-803',
    medicineId: 'm-303',
    scheduleId: 's-403',
    patientId: 'p-201',
    scheduledTime: '2026-11-21T20:30:00',
    status: 'missed',
    actualTime: '2026-11-21T20:45:10',
    voiceReminderId: 'v-503',
    alertTriggered: true,
    notes: 'Elder felt nauseous, reported missed; Priya called',
  },
  {
    id: 'dose-804',
    medicineId: 'm-301',
    scheduleId: 's-401',
    patientId: 'p-201',
    scheduledTime: '2026-11-21T08:30:00',
    status: 'taken',
    actualTime: '2026-11-21T08:31:00',
    voiceReminderId: 'v-501',
    videoDeliveredId: 'vid-701',
    alertTriggered: false,
  }
];

const SEED_ALERTS: CaregiverAlert[] = [
  {
    id: 'alert-901',
    patientId: 'p-201',
    doseId: 'dose-803',
    type: 'missed',
    severity: 'high',
    // PRIVACY RULE: Never mention medicine name!
    message: "Alert: Savitri Devi's scheduled evening dose was marked as missed. Please check in with her.",
    channel: 'sms',
    timestamp: '2026-11-21T20:45:15Z',
    isRead: true,
    escalatedToPhone: '+91 98765 43210',
  }
];

const SEED_ALERT_SETTINGS: AlertSettings = {
  timeoutMinutes: 30,
  notifySms: true,
  notifyPush: true,
  soundAlert: true,
  guardianPhone: '+91 98765 43210',
};

class StorageService {
  private getItem<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.warn(`Storage get error for ${key}:`, e);
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Storage set error for ${key}:`, e);
    }
  }

  // Initialize seed data if empty
  initDefaults(): void {
    if (!localStorage.getItem(STORAGE_KEYS.GUARDIAN)) {
      this.setItem(STORAGE_KEYS.GUARDIAN, SEED_GUARDIAN);
    }
    if (!localStorage.getItem(STORAGE_KEYS.PATIENTS)) {
      this.setItem(STORAGE_KEYS.PATIENTS, SEED_PATIENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVE_PATIENT_ID)) {
      this.setItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, 'p-201');
    }
    if (!localStorage.getItem(STORAGE_KEYS.MEDICINES)) {
      this.setItem(STORAGE_KEYS.MEDICINES, SEED_MEDICINES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SCHEDULES)) {
      this.setItem(STORAGE_KEYS.SCHEDULES, SEED_SCHEDULES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.VOICE_REMINDERS)) {
      this.setItem(STORAGE_KEYS.VOICE_REMINDERS, SEED_VOICE_REMINDERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.MEMORIES)) {
      this.setItem(STORAGE_KEYS.MEMORIES, SEED_MEMORIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.VIDEOS)) {
      this.setItem(STORAGE_KEYS.VIDEOS, SEED_VIDEOS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.DOSES)) {
      this.setItem(STORAGE_KEYS.DOSES, SEED_DOSES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ALERTS)) {
      this.setItem(STORAGE_KEYS.ALERTS, SEED_ALERTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ALERT_SETTINGS)) {
      this.setItem(STORAGE_KEYS.ALERT_SETTINGS, SEED_ALERT_SETTINGS);
    }
  }

  getGuardian(): Guardian {
    return this.getItem(STORAGE_KEYS.GUARDIAN, SEED_GUARDIAN);
  }

  saveGuardian(guardian: Guardian): void {
    this.setItem(STORAGE_KEYS.GUARDIAN, guardian);
  }

  getPatients(): Patient[] {
    return this.getItem(STORAGE_KEYS.PATIENTS, SEED_PATIENTS);
  }

  savePatients(patients: Patient[]): void {
    this.setItem(STORAGE_KEYS.PATIENTS, patients);
  }

  getActivePatientId(): string {
    return this.getItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, 'p-201');
  }

  setActivePatientId(id: string): void {
    this.setItem(STORAGE_KEYS.ACTIVE_PATIENT_ID, id);
  }

  getMedicines(): Medicine[] {
    return this.getItem(STORAGE_KEYS.MEDICINES, SEED_MEDICINES);
  }

  saveMedicines(medicines: Medicine[]): void {
    this.setItem(STORAGE_KEYS.MEDICINES, medicines);
  }

  getSchedules(): MedicationSchedule[] {
    return this.getItem(STORAGE_KEYS.SCHEDULES, SEED_SCHEDULES);
  }

  saveSchedules(schedules: MedicationSchedule[]): void {
    this.setItem(STORAGE_KEYS.SCHEDULES, schedules);
  }

  getVoiceReminders(): VoiceReminder[] {
    return this.getItem(STORAGE_KEYS.VOICE_REMINDERS, SEED_VOICE_REMINDERS);
  }

  saveVoiceReminders(reminders: VoiceReminder[]): void {
    this.setItem(STORAGE_KEYS.VOICE_REMINDERS, reminders);
  }

  getMemories(): MemoryItem[] {
    return this.getItem(STORAGE_KEYS.MEMORIES, SEED_MEMORIES);
  }

  saveMemories(memories: MemoryItem[]): void {
    this.setItem(STORAGE_KEYS.MEMORIES, memories);
  }

  getVideos(): GeneratedVideo[] {
    return this.getItem(STORAGE_KEYS.VIDEOS, SEED_VIDEOS);
  }

  saveVideos(videos: GeneratedVideo[]): void {
    this.setItem(STORAGE_KEYS.VIDEOS, videos);
  }

  getDoses(): DoseRecord[] {
    return this.getItem(STORAGE_KEYS.DOSES, SEED_DOSES);
  }

  saveDoses(doses: DoseRecord[]): void {
    this.setItem(STORAGE_KEYS.DOSES, doses);
  }

  getAlerts(): CaregiverAlert[] {
    return this.getItem(STORAGE_KEYS.ALERTS, SEED_ALERTS);
  }

  saveAlerts(alerts: CaregiverAlert[]): void {
    this.setItem(STORAGE_KEYS.ALERTS, alerts);
  }

  getAlertSettings(): AlertSettings {
    return this.getItem(STORAGE_KEYS.ALERT_SETTINGS, SEED_ALERT_SETTINGS);
  }

  saveAlertSettings(settings: AlertSettings): void {
    this.setItem(STORAGE_KEYS.ALERT_SETTINGS, settings);
  }

  // Clear demo data
  resetAll(): void {
    localStorage.clear();
    this.initDefaults();
  }
}

export const storageService = new StorageService();
storageService.initDefaults();
