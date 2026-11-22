import React, { useState } from 'react';
import { 
  Smartphone, 
  CheckCircle, 
  Settings, 
  AlertTriangle,
  Lock,
  Send
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { notificationService } from '../../services/notificationService';

export const AlertsView: React.FC = () => {
  const { 
    alerts, 
    alertSettings, 
    updateAlertSettings, 
    markAlertAsRead, 
    clearAllAlerts, 
    activePatientId, 
    patients 
  } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];

  const [timeoutMinutes, setTimeoutMinutes] = useState(alertSettings.timeoutMinutes || 30);
  const [notifySms, setNotifySms] = useState(alertSettings.notifySms ?? true);
  const [notifyPush, setNotifyPush] = useState(alertSettings.notifyPush ?? true);
  const [guardianPhone, setGuardianPhone] = useState(alertSettings.guardianPhone || '+91 98765 43210');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateAlertSettings({
      timeoutMinutes: Number(timeoutMinutes),
      notifySms,
      notifyPush,
      guardianPhone,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleTriggerTestAlert = () => {
    notificationService.dispatchAlert(
      activePatient?.name || 'Savitri Devi',
      'Test Morning Scheduled Dose',
      'unconfirmed_timeout',
      activePatient?.id || 'p-201'
    );
    useAppStore.getState().refreshState();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Caregiver Alerts & Notification Log
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Feature F7: Real-time escalation for unconfirmed doses and missed medication, with strict medical privacy protection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleTriggerTestAlert}
            className="px-3.5 py-2 rounded-xl bg-[#26211d] hover:bg-[#332a22] text-[#c3a47b] text-xs font-sans-ui font-semibold border border-[#c3a47b]/30 flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Dispatch Test Escalation Alert</span>
          </button>
          {alerts.length > 0 && (
            <button
              onClick={clearAllAlerts}
              className="px-3 py-2 rounded-xl bg-[#1c1815] text-stone-400 hover:text-red-400 text-xs font-sans-ui border border-white/5"
            >
              Clear Log
            </button>
          )}
        </div>
      </div>

      {/* Privacy Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3">
        <Lock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs font-serif text-emerald-200">
          <strong className="text-emerald-300 font-bold block mb-0.5">
            Strict Medical Privacy Policy (PRD Compliance Verified)
          </strong>
          SMS and Push notifications dispatched to family members or external telecommunication carriers NEVER reveal specific medication names, chemical compounds, or dosages. Alerts strictly report timing and adherence status to protect elder dignity.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Configurable Alert Settings */}
        <div className="p-6 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 space-y-6">
          <div className="flex items-center gap-2 text-xl font-serif font-bold text-[#f7f4ee]">
            <Settings className="w-5 h-5 text-[#c3a47b]" />
            <span>Escalation Rule Settings</span>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div>
              <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                Unconfirmed Dose Grace Period: <strong className="text-[#f7f4ee]">{timeoutMinutes} Minutes</strong>
              </label>
              <input
                type="range"
                min={5}
                max={60}
                step={5}
                value={timeoutMinutes}
                onChange={(e) => setTimeoutMinutes(Number(e.target.value))}
                className="w-full accent-[#c3a47b] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                <span>5 mins (Demo)</span>
                <span>30 mins (Default)</span>
                <span>60 mins</span>
              </div>
              <p className="text-[11px] text-stone-400 font-serif mt-1">
                If the elder has not confirmed Taking or Missing within this window, an automated SMS alert is dispatched.
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-sans-ui text-[#f7f4ee]">Dispatch SMS to Caregiver</span>
                <input
                  type="checkbox"
                  checked={notifySms}
                  onChange={(e) => setNotifySms(e.target.checked)}
                  className="rounded text-[#c3a47b] focus:ring-[#c3a47b] w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-sans-ui text-[#f7f4ee]">Push Notifications to Phone</span>
                <input
                  type="checkbox"
                  checked={notifyPush}
                  onChange={(e) => setNotifyPush(e.target.checked)}
                  className="rounded text-[#c3a47b] focus:ring-[#c3a47b] w-4 h-4"
                />
              </label>
            </div>

            <div className="pt-2 border-t border-white/10">
              <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                Guardian Emergency Number
              </label>
              <input
                type="tel"
                value={guardianPhone}
                onChange={(e) => setGuardianPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-sm shadow transition-all"
            >
              Save Alert Preferences
            </button>

            {saveSuccess && (
              <p className="text-xs text-emerald-400 font-sans-ui text-center">
                Settings saved successfully!
              </p>
            )}
          </form>
        </div>

        {/* Center & Right Columns: Simulated SMS & Push Notification Chronological Log */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#c3a47b]" />
              <span>Simulated Notification Log ({alerts.length})</span>
            </h3>
            <span className="text-xs font-sans-ui text-stone-400">
              Simulating Twilio SMS & Mobile Push API
            </span>
          </div>

          {alerts.length === 0 ? (
            <div className="p-12 rounded-3xl bg-[#1c1815] border border-white/5 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-950/60 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif font-bold text-[#f7f4ee]">
                All Doses Up-to-Date
              </h4>
              <p className="text-xs font-serif text-[#c7beaf] max-w-sm mx-auto">
                No active escalations. When a dose is missed or left unconfirmed on the tablet, a simulated SMS log appears here immediately.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 sm:p-5 rounded-2xl bg-[#1c1815] border transition-all flex flex-col sm:flex-row items-start justify-between gap-4 ${
                    alert.isRead ? 'border-white/10 opacity-75' : 'border-[#d97757] shadow-lg shadow-red-950/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`p-2.5 rounded-xl mt-0.5 ${
                      alert.type === 'missed' ? 'bg-red-950/60 text-red-400' : 'bg-amber-950/60 text-amber-400'
                    }`}>
                      <AlertTriangle className="w-5 h-5" />
                    </span>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-sans-ui uppercase px-2 py-0.5 rounded-full font-bold ${
                          alert.type === 'missed' ? 'bg-red-900/40 text-red-300' : 'bg-amber-900/40 text-amber-300'
                        }`}>
                          {alert.type === 'missed' ? 'Elder Tapped Missed' : 'Unconfirmed Timeout (30m)'}
                        </span>
                        <span className="text-[11px] text-stone-500 font-mono">
                          {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      {/* Notification text preview */}
                      <p className="text-sm font-serif text-[#f7f4ee]">
                        "{alert.message}"
                      </p>

                      <div className="flex items-center gap-3 text-[11px] font-sans-ui text-stone-400 pt-1">
                        <span>Dispatched to: <strong className="text-stone-300">{alert.escalatedToPhone}</strong></span>
                        <span>· Channel: {alert.channel.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>

                  {!alert.isRead && (
                    <button
                      onClick={() => markAlertAsRead(alert.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#26211d] hover:bg-[#332a22] text-xs font-sans-ui text-[#c3a47b] border border-[#c3a47b]/20 whitespace-nowrap self-end sm:self-center"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
