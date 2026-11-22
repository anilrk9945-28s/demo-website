import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Mic, 
  Video, 
  Pill, 
  ExternalLink,
  Sparkles,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const DashboardView: React.FC<{ onNavigateTab: (tab: string) => void }> = ({ onNavigateTab }) => {
  const { 
    medicines, 
    schedules, 
    doses, 
    alerts, 
    activePatientId, 
    patients, 
    getAdherenceRate,
    simulateDoseNow,
    guardian 
  } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const adherence = getAdherenceRate();
  const patientMeds = medicines.filter((m) => m.patientId === activePatient?.id && m.isActive);
  const patientSchedules = schedules.filter((s) => s.patientId === activePatient?.id && s.isActive);
  const unreadAlerts = alerts.filter((a) => !a.isRead);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome & Summary Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#261e18] via-[#1c1815] to-[#120f0d] border border-[#c3a47b]/30 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] text-xs font-sans-ui font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guardian Live Care Deck · {guardian.relationship} Priya</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#f7f4ee]">
            {activePatient?.name || 'Savitri Devi'}'s Medication Overview
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] max-w-xl">
            {patientMeds.length} active prescription regimens synchronized across morning, afternoon, and evening voice reminders in {activePatient?.preferredLanguage.toUpperCase()}.
          </p>
        </div>

        {/* Big Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/patient"
            target="_blank"
            className="px-6 py-3.5 rounded-2xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-sm shadow-xl flex items-center gap-2 transform active:scale-95 transition-all"
          >
            <span>Open Patient Mode (/patient)</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
          <button
            onClick={() => simulateDoseNow()}
            className="px-5 py-3.5 rounded-2xl bg-[#26211d] hover:bg-[#332a22] text-[#c3a47b] border border-[#c3a47b]/40 text-sm font-sans-ui font-semibold flex items-center gap-2 transition-all"
          >
            <Clock className="w-4 h-4" />
            <span>Simulate Dose Now</span>
          </button>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Adherence Rate */}
        <div className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex items-center justify-between">
          <div>
            <span className="text-xs font-sans-ui text-stone-400 uppercase tracking-wider block">
              7-Day Adherence
            </span>
            <span className="text-3xl font-serif font-bold text-[#f7f4ee] mt-1 block">
              {adherence}%
            </span>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-sans-ui">
              <TrendingUp className="w-3 h-3" />
              <span>Above WHO clinical threshold</span>
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-[#c3a47b]/15 text-[#c3a47b] flex items-center justify-center font-serif text-xl font-bold">
            {adherence}%
          </div>
        </div>

        {/* Active Medications */}
        <div 
          onClick={() => onNavigateTab('medicines')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex items-center justify-between cursor-pointer hover:border-[#c3a47b]/50 transition-all"
        >
          <div>
            <span className="text-xs font-sans-ui text-stone-400 uppercase tracking-wider block">
              Daily Medicines
            </span>
            <span className="text-3xl font-serif font-bold text-[#f7f4ee] mt-1 block">
              {patientMeds.length}
            </span>
            <span className="text-[11px] text-[#c3a47b] font-sans-ui mt-1 block">
              {patientSchedules.length} scheduled dose times
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#26211d] text-[#c3a47b] flex items-center justify-center">
            <Pill className="w-6 h-6" />
          </div>
        </div>

        {/* Escalation Alerts */}
        <div 
          onClick={() => onNavigateTab('alerts')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex items-center justify-between cursor-pointer hover:border-[#c3a47b]/50 transition-all"
        >
          <div>
            <span className="text-xs font-sans-ui text-stone-400 uppercase tracking-wider block">
              Caregiver Alerts
            </span>
            <span className={`text-3xl font-serif font-bold mt-1 block ${
              unreadAlerts.length > 0 ? 'text-[#d97757]' : 'text-[#f7f4ee]'
            }`}>
              {unreadAlerts.length}
            </span>
            <span className="text-[11px] text-stone-400 font-sans-ui mt-1 block">
              {unreadAlerts.length > 0 ? 'Attention required' : 'All clear right now'}
            </span>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            unreadAlerts.length > 0 ? 'bg-red-950/60 text-[#d97757]' : 'bg-[#26211d] text-stone-400'
          }`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Family Voice Reminders */}
        <div 
          onClick={() => onNavigateTab('voice')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex items-center justify-between cursor-pointer hover:border-[#c3a47b]/50 transition-all"
        >
          <div>
            <span className="text-xs font-sans-ui text-stone-400 uppercase tracking-wider block">
              Recorded Voices
            </span>
            <span className="text-3xl font-serif font-bold text-[#f7f4ee] mt-1 block">
              3 Active
            </span>
            <span className="text-[11px] text-stone-400 font-sans-ui mt-1 block">
              Priya & Kabir in Hindi
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#26211d] text-[#c3a47b] flex items-center justify-center">
            <Mic className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Unread Alerts Banner if any */}
      {unreadAlerts.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#2b1712] border-2 border-[#d97757] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-red-950 text-red-400">
              <AlertTriangle className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-serif font-bold text-[#f7f4ee]">
                Active Alert: {unreadAlerts[0].message}
              </p>
              <p className="text-xs font-sans-ui text-stone-400 mt-0.5">
                Dispatched via SMS to {unreadAlerts[0].escalatedToPhone}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('alerts')}
            className="px-4 py-2 rounded-xl bg-[#d97757] hover:bg-[#c86d51] text-white text-xs font-sans-ui font-bold whitespace-nowrap"
          >
            Review Escalation
          </button>
        </div>
      )}

      {/* Today's Medication Timeline */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#c3a47b]" />
              <span>Today's Dose Schedule</span>
            </h3>
            <p className="text-xs font-serif text-[#c7beaf]">
              Monitored in real-time. Confirmed doses immediately unlock AI memory videos.
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('medicines')}
            className="text-xs text-[#c3a47b] hover:underline font-sans-ui flex items-center gap-1"
          >
            <span>Edit Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-4">
          {patientSchedules.map((sched) => {
            const med = patientMeds.find((m) => m.id === sched.medicineId);
            const isTaken = doses.some(
              (d) => d.scheduleId === sched.id && d.status === 'taken'
            );

            return (
              <div
                key={sched.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#120f0d] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-[#c3a47b]/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/30 flex flex-col items-center justify-center text-[#c3a47b]">
                    <span className="text-xs font-mono font-bold">{sched.time}</span>
                    <span className="text-[10px] text-stone-500 font-sans-ui uppercase">{sched.label.split(' ')[0]}</span>
                  </div>

                  <div>
                    <h4 className="text-lg font-serif font-bold text-[#f7f4ee]">
                      {med?.name || 'Prescription Pill'}
                    </h4>
                    <p className="text-xs font-sans-ui text-[#c7beaf]">
                      {med?.dosage} · {sched.mealRelation.replace('_', ' ')} · {med?.purpose}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  {isTaken ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 text-xs font-sans-ui font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Taken & Confirmed</span>
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/40 text-amber-300 border border-amber-500/30 text-xs font-sans-ui">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Pending</span>
                      </span>
                      <button
                        onClick={() => simulateDoseNow(med?.id)}
                        className="px-3 py-1 rounded-lg bg-[#26211d] text-[#c3a47b] hover:text-white text-xs font-sans-ui border border-white/10"
                      >
                        Simulate
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          onClick={() => onNavigateTab('voice')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 hover:border-[#c3a47b] cursor-pointer transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#c3a47b]/20 text-[#c3a47b] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Mic className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-serif font-bold text-[#f7f4ee]">
            Voice Studio
          </h4>
          <p className="text-xs font-serif text-[#c7beaf]">
            Record reminders directly from your browser microphone in Hindi, Kannada, Tamil, or Telugu.
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('videos')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 hover:border-[#c3a47b] cursor-pointer transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#c3a47b]/20 text-[#c3a47b] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Video className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-serif font-bold text-[#f7f4ee]">
            AI Memory Videos
          </h4>
          <p className="text-xs font-serif text-[#c7beaf]">
            Upload family photos and generate nostalgic AI video rewards that play after every confirmed dose.
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('medicines')}
          className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 hover:border-[#c3a47b] cursor-pointer transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#c3a47b]/20 text-[#c3a47b] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Pill className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-serif font-bold text-[#f7f4ee]">
            Prescriptions & Schedulers
          </h4>
          <p className="text-xs font-serif text-[#c7beaf]">
            Adjust duration, dose times, and meal rules. Historical logs remain completely intact.
          </p>
        </div>
      </div>
    </div>
  );
};
