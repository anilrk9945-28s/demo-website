import type { CaregiverAlert } from '../types';
import { storageService } from './storageService';

/**
 * NotificationService Interface & Mock Implementation
 * 
 * PRODUCTION PLUG-IN GUIDE:
 * To integrate with real delivery channels:
 * 1. Twilio SMS / WhatsApp Business Messaging API for phone alerts
 * 2. Firebase Cloud Messaging (FCM) / Apple APNs for mobile push notifications
 * 3. OneSignal / Courier for cross-channel orchestration
 * 
 * PRIVACY SPECIFICATION:
 * By medical privacy design, medication names, dosages, and medical conditions
 * are strictly sanitized and NEVER included in external SMS or push notifications.
 * Only non-stigmatizing dose timing and escalation status are dispatched.
 */
export interface INotificationService {
  dispatchAlert(
    patientName: string,
    timeLabel: string,
    reason: 'missed' | 'unconfirmed_timeout',
    patientId: string,
    doseId?: string
  ): CaregiverAlert;
  getAlerts(): CaregiverAlert[];
  markAsRead(alertId: string): void;
  clearAllAlerts(): void;
}

class NotificationService implements INotificationService {
  dispatchAlert(
    patientName: string,
    timeLabel: string,
    reason: 'missed' | 'unconfirmed_timeout',
    patientId: string,
    doseId?: string
  ): CaregiverAlert {
    const settings = storageService.getAlertSettings();
    const isTimeout = reason === 'unconfirmed_timeout';

    // PRIVACY ENFORCEMENT: Never reveal medicine names or diagnosis
    const message = isTimeout
      ? `[Smaran Care Alert] ${patientName}'s scheduled ${timeLabel} dose has remained unconfirmed for ${settings.timeoutMinutes} minutes. Please check in with them.`
      : `[Smaran Care Alert] ${patientName} tapped 'Missed' for their scheduled ${timeLabel} dose. Please call them to ensure everything is okay.`;

    const newAlert: CaregiverAlert = {
      id: `alert-${Date.now()}`,
      patientId,
      doseId,
      type: reason,
      severity: isTimeout ? 'medium' : 'high',
      message,
      channel: settings.notifySms ? 'sms' : 'push',
      timestamp: new Date().toISOString(),
      isRead: false,
      escalatedToPhone: settings.guardianPhone,
    };

    const existingAlerts = storageService.getAlerts();
    storageService.saveAlerts([newAlert, ...existingAlerts]);

    // If browser supports notifications and allowed, display desktop notification
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('Smaran Caregiver Alert', {
          body: message,
          icon: '/favicon.ico',
        });
      } catch (e) {
        console.warn('Browser notification error:', e);
      }
    }

    return newAlert;
  }

  getAlerts(): CaregiverAlert[] {
    return storageService.getAlerts();
  }

  markAsRead(alertId: string): void {
    const alerts = storageService.getAlerts().map((a) =>
      a.id === alertId ? { ...a, isRead: true } : a
    );
    storageService.saveAlerts(alerts);
  }

  clearAllAlerts(): void {
    storageService.saveAlerts([]);
  }
}

export const notificationService = new NotificationService();
