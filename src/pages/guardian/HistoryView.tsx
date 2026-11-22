import React from 'react';
import { CheckCircle, XCircle, Clock, Video, Filter } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const HistoryView: React.FC = () => {
  const { doses, medicines, videos, activePatientId, patients } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const patientDoses = doses.filter((d) => d.patientId === activePatient?.id);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Adherence Dose History
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Complete audit trail of all scheduled medication doses, confirmation timestamps, and delivered video rewards for {activePatient?.name || 'Maa'}.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#1c1815] border border-[#c3a47b]/20 overflow-hidden shadow-xl">
        <div className="p-4 sm:p-6 bg-[#261f19] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#c3a47b]" />
            <span className="text-xs font-sans-ui text-[#f7f4ee] font-semibold uppercase tracking-wider">
              Recorded Dose Events ({patientDoses.length})
            </span>
          </div>
          <span className="text-xs font-sans-ui text-stone-400">
            Encrypted historical audit log
          </span>
        </div>

        <div className="divide-y divide-white/5 overflow-x-auto">
          {patientDoses.map((dose) => {
            const med = medicines.find((m) => m.id === dose.medicineId);
            const videoDelivered = videos.find((v) => v.id === dose.videoDeliveredId);

            return (
              <div
                key={dose.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#26211d]/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    dose.status === 'taken'
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30'
                      : dose.status === 'missed'
                      ? 'bg-red-950/80 text-red-400 border border-red-500/30'
                      : 'bg-amber-950/80 text-amber-400 border border-amber-500/30'
                  }`}>
                    {dose.status === 'taken' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : dose.status === 'missed' ? (
                      <XCircle className="w-5 h-5" />
                    ) : (
                      <Clock className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-serif font-bold text-[#f7f4ee]">
                      {med?.name || 'Metformin 500mg'}
                    </h4>
                    <p className="text-xs font-sans-ui text-stone-400">
                      Scheduled: {new Date(dose.scheduledTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                      {dose.actualTime && ` · Confirmed at ${new Date(dose.actualTime).toLocaleTimeString([], { timeStyle: 'short' })}`}
                    </p>
                    {dose.notes && (
                      <p className="text-[11px] font-serif text-[#d97757] mt-0.5">
                        Note: {dose.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  {videoDelivered && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120f0d] text-[#c3a47b] border border-[#c3a47b]/30 text-xs font-sans-ui">
                      <Video className="w-3.5 h-3.5" />
                      <span className="line-clamp-1 max-w-[140px]">{videoDelivered.title}</span>
                    </div>
                  )}

                  <span className={`px-3 py-1 rounded-full text-xs font-sans-ui font-bold uppercase tracking-wider ${
                    dose.status === 'taken'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      : dose.status === 'missed'
                      ? 'bg-red-950 text-red-300 border border-red-500/40'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}>
                    {dose.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
