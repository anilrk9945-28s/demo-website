import React, { useState } from 'react';
import { 
  Pill, 
  Plus, 
  Trash2, 
  Edit3, 
  Clock, 
  AlertCircle, 
  Calendar,
  Save,
  X
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { Medicine, MedicationSchedule } from '../../types';

export const MedicinesView: React.FC = () => {
  const { 
    medicines, 
    schedules, 
    addMedicine, 
    updateMedicine, 
    deleteMedicine, 
    activePatientId, 
    patients 
  } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const patientMeds = medicines.filter((m) => m.patientId === activePatient?.id && m.isActive);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMedId, setEditingMedId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [dosage, setDosage] = useState('1 tablet');
  const [instructions, setInstructions] = useState('Take with warm water after meal');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [durationDays, setDurationDays] = useState(90);

  // Schedule times
  const [scheduleList, setScheduleList] = useState<Array<{ time: string; label: string; mealRelation: MedicationSchedule['mealRelation'] }>>([
    { time: '08:30', label: 'Morning Dose', mealRelation: 'after_meal' }
  ]);

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleAddScheduleSlot = () => {
    setScheduleList([
      ...scheduleList,
      { time: '13:30', label: 'Afternoon Dose', mealRelation: 'after_meal' }
    ]);
  };

  const handleRemoveScheduleSlot = (index: number) => {
    if (scheduleList.length <= 1) return;
    setScheduleList(scheduleList.filter((_, i) => i !== index));
  };

  const handleUpdateScheduleSlot = (index: number, field: string, value: any) => {
    setScheduleList(
      scheduleList.map((slot, i) => (i === index ? { ...slot, [field]: value } : slot))
    );
  };

  const resetForm = () => {
    setName('');
    setPurpose('');
    setDosage('1 tablet');
    setInstructions('Take with warm water after meal');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate('');
    setDurationDays(90);
    setScheduleList([{ time: '08:30', label: 'Morning Dose', mealRelation: 'after_meal' }]);
    setEditingMedId(null);
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validation rules from PRD
    if (!name.trim()) {
      setValidationError('Tablet/medicine name is required.');
      return;
    }
    if (!dosage.trim()) {
      setValidationError('Dosage is required (e.g. 1 tablet, 5ml).');
      return;
    }
    if (endDate && startDate && new Date(endDate) < new Date(startDate)) {
      setValidationError('End date must be on or after start date.');
      return;
    }

    if (editingMedId) {
      // Future edit only
      updateMedicine(editingMedId, {
        name,
        purpose,
        dosage,
        instructions,
        startDate,
        endDate: endDate || undefined,
        durationDays,
      });
    } else {
      addMedicine(
        {
          patientId: activePatient?.id || 'p-201',
          name,
          purpose,
          dosage,
          instructions,
          startDate,
          endDate: endDate || undefined,
          durationDays,
          isActive: true,
          colorTag: '#c3a47b',
        },
        scheduleList
      );
    }

    resetForm();
    setShowAddModal(false);
  };

  const startEdit = (med: Medicine) => {
    setEditingMedId(med.id);
    setName(med.name);
    setPurpose(med.purpose);
    setDosage(med.dosage);
    setInstructions(med.instructions);
    setStartDate(med.startDate);
    setEndDate(med.endDate || '');
    setDurationDays(med.durationDays || 90);

    const existingScheds = schedules.filter((s) => s.medicineId === med.id);
    if (existingScheds.length > 0) {
      setScheduleList(
        existingScheds.map((s) => ({
          time: s.time,
          label: s.label,
          mealRelation: s.mealRelation,
        }))
      );
    }
    setShowAddModal(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Medicines & Schedules
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Features F3 & F4: Configure daily tablets, meal timings, and dosage cycles for {activePatient?.name || 'Maa'}. Edits apply to future doses; history is safely preserved.
          </p>
        </div>

        <button
          onClick={() => { resetForm(); setShowAddModal(true); }}
          className="px-4 py-2.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-sm font-sans-ui font-bold shadow flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Medicine</span>
        </button>
      </div>

      {/* Medicines Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patientMeds.map((med) => {
          const medSchedules = schedules.filter((s) => s.medicineId === med.id && s.isActive);
          return (
            <div
              key={med.id}
              className="p-6 rounded-2xl bg-[#1c1815] border border-[#c3a47b]/20 flex flex-col justify-between space-y-4 hover:border-[#c3a47b]/50 transition-all shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="inline-flex p-3 rounded-xl bg-[#c3a47b]/15 text-[#c3a47b]">
                    <Pill className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => startEdit(med)}
                      className="p-2 rounded-lg text-stone-400 hover:text-[#c3a47b] hover:bg-[#26211d]"
                      title="Edit medicine parameters"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMedicine(med.id)}
                      className="p-2 rounded-lg text-stone-400 hover:text-red-400 hover:bg-[#26211d]"
                      title="Delete medicine (keeps historical dose adherence)"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="text-xl font-serif font-bold text-[#f7f4ee]">
                    {med.name}
                  </h3>
                  <p className="text-sm font-sans-ui text-[#c3a47b] mt-0.5">
                    {med.dosage} · {med.purpose}
                  </p>
                  <p className="text-xs font-serif text-[#c7beaf] mt-2 italic">
                    "{med.instructions}"
                  </p>
                </div>
              </div>

              {/* Schedules */}
              <div className="pt-3 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-sans-ui text-stone-400 uppercase tracking-widest block">
                  Daily Dose Times
                </span>
                <div className="flex flex-wrap gap-2">
                  {medSchedules.map((s) => (
                    <span
                      key={s.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120f0d] text-[#f7f4ee] border border-[#c3a47b]/30 text-xs font-mono"
                    >
                      <Clock className="w-3 h-3 text-[#c3a47b]" />
                      <span>{s.time}</span>
                      <span className="text-[10px] text-stone-400">({s.label})</span>
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] font-sans-ui text-stone-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>From {med.startDate}</span>
                  </span>
                  <span>{med.endDate ? `Until ${med.endDate}` : `${med.durationDays || 90} days cycle`}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-xl bg-[#1c1815] border border-[#c3a47b]/40 rounded-3xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-2xl font-serif font-bold text-[#f7f4ee]">
                {editingMedId ? 'Edit Medicine Details' : 'Add Medication for ' + (activePatient?.name || 'Maa')}
              </h3>
              <p className="text-xs font-serif text-[#c7beaf] mt-1">
                Enter tablet details and daily reminder times. Edits apply to future reminders.
              </p>
            </div>

            {validationError && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-red-200 text-xs font-sans-ui flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                    Medicine / Tablet Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Metformin 500mg"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                    Dosage *
                  </label>
                  <input
                    type="text"
                    required
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="e.g. 1 tablet, 5ml"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                  Purpose / Medical Note (for family reference)
                </label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Morning sugar regulation, BP control"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                  Instructions for Patient
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Take 15 minutes after breakfast with lukewarm water"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-sans-ui text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                    End Date (optional)
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-sans-ui text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>
              </div>

              {/* F4 Daily Schedules */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-sans-ui text-[#c7beaf] font-semibold uppercase tracking-wider">
                    Daily Dose Times ({scheduleList.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddScheduleSlot}
                    className="text-xs text-[#c3a47b] hover:underline flex items-center gap-1 font-sans-ui"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Another Time</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {scheduleList.map((slot, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-xl bg-[#120f0d] border border-white/10 flex flex-wrap items-center gap-3"
                    >
                      <input
                        type="time"
                        value={slot.time}
                        onChange={(e) => handleUpdateScheduleSlot(index, 'time', e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-[#1c1815] border border-[#c3a47b]/30 text-[#f7f4ee] font-mono text-sm focus:outline-none focus:border-[#c3a47b]"
                      />

                      <input
                        type="text"
                        value={slot.label}
                        onChange={(e) => handleUpdateScheduleSlot(index, 'label', e.target.value)}
                        placeholder="e.g. Morning Dose"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-[#1c1815] border border-[#c3a47b]/30 text-[#f7f4ee] text-xs font-serif"
                      />

                      <select
                        value={slot.mealRelation}
                        onChange={(e) => handleUpdateScheduleSlot(index, 'mealRelation', e.target.value)}
                        className="px-2 py-1.5 rounded-lg bg-[#1c1815] border border-[#c3a47b]/30 text-[#f7f4ee] text-xs font-serif"
                      >
                        <option value="after_meal">After Meal</option>
                        <option value="before_meal">Before Meal</option>
                        <option value="with_meal">With Meal</option>
                        <option value="empty_stomach">Empty Stomach</option>
                      </select>

                      {scheduleList.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveScheduleSlot(index)}
                          className="p-1.5 text-stone-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 rounded-xl bg-[#120f0d] hover:bg-[#26211d] text-[#c7beaf] text-sm font-sans-ui"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-sm shadow flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingMedId ? 'Update Medicine' : 'Save Medicine Schedule'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
