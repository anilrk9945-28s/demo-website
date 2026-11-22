export type Language = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
];

export interface Guardian {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship: string;
  isLoggedIn: boolean;
  consentGranted: boolean;
  avatarUrl?: string;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email?: string;
  preferredLanguage: Language;
  guardianId: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  notes?: string;
}

export interface Medicine {
  id: string;
  patientId: string;
  name: string;
  purpose: string;
  dosage: string;
  instructions: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;   // YYYY-MM-DD
  durationDays?: number;
  isActive: boolean;
  colorTag?: string;
  createdAt: string;
  deletedAt?: string; // Soft delete to keep historical records
}

export interface MedicationSchedule {
  id: string;
  medicineId: string;
  patientId: string;
  time: string; // "08:30"
  label: string; // "Morning", "Afternoon", "Night"
  mealRelation: 'before_meal' | 'with_meal' | 'after_meal' | 'empty_stomach';
  daysOfWeek: number[]; // 0=Sun, 1=Mon, etc. (empty = every day)
  isActive: boolean;
}

export interface VoiceReminder {
  id: string;
  medicineId: string;
  patientId: string;
  language: Language;
  audioBlobUrl?: string;
  audioBase64?: string; // For localStorage persistence
  durationSeconds: number;
  recorderName: string; // e.g. "Daughter Priya"
  recordedAt: string;
  transcriptText: string;
  useFallbackTts: boolean;
}

export interface MemoryItem {
  id: string;
  patientId: string;
  title: string;
  description: string;
  photoUrl: string;
  year: string;
  tags: string[];
  createdAt: string;
}

export interface GeneratedVideo {
  id: string;
  patientId: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  durationSeconds: number;
  status: 'queued' | 'generating' | 'ready' | 'failed';
  progress: number; // 0 - 100
  memoriesUsed: string[];
  isApproved: boolean;
  language: Language;
  createdAt: string;
  audioTheme: string;
}

export interface DoseRecord {
  id: string;
  medicineId: string;
  scheduleId: string;
  patientId: string;
  scheduledTime: string; // ISO string e.g. "2026-11-22T08:30:00"
  status: 'pending' | 'taken' | 'missed' | 'unconfirmed';
  actualTime?: string;
  voiceReminderId?: string;
  videoDeliveredId?: string;
  alertTriggered: boolean;
  notes?: string;
}

export interface CaregiverAlert {
  id: string;
  patientId: string;
  doseId?: string;
  type: 'missed' | 'unconfirmed_timeout' | 'system';
  severity: 'medium' | 'high';
  message: string; // Privacy compliant: NO medicine names!
  channel: 'sms' | 'push' | 'dashboard';
  timestamp: string;
  isRead: boolean;
  escalatedToPhone?: string;
}

export interface AlertSettings {
  timeoutMinutes: number; // Default 30 minutes
  notifySms: boolean;
  notifyPush: boolean;
  soundAlert: boolean;
  guardianPhone: string;
}
