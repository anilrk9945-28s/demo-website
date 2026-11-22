import React, { useState } from 'react';
import { 
  Plus, 
  Phone, 
  Mail, 
  Edit3, 
  Trash2, 
  CheckCircle,
  Calendar,
  X,
  AlertCircle
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { SUPPORTED_LANGUAGES, type Language, type Patient } from '../../types';

export const PatientsView: React.FC = () => {
  const { 
    patients, 
    activePatientId, 
    setActivePatientId, 
    addPatient, 
    updatePatient, 
    deletePatient,
    guardian 
  } = useAppStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPatientId, setEditingPatientId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>('hi');
  const [dateOfBirth, setDateOfBirth] = useState('1954-08-15');
  const [notes, setNotes] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const resetForm = () => {
    setName('');
    setPhone('+91 ');
    setEmail('');
    setPreferredLanguage('hi');
    setDateOfBirth('1954-08-15');
    setNotes('');
    setAvatarUrl('');
    setEditingPatientId(null);
    setValidationError(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (patient: Patient) => {
    setEditingPatientId(patient.id);
    setName(patient.name);
    setPhone(patient.phone);
    setEmail(patient.email || '');
    setPreferredLanguage(patient.preferredLanguage);
    setDateOfBirth(patient.dateOfBirth || '');
    setNotes(patient.notes || '');
    setAvatarUrl(patient.avatarUrl || '');
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validation
    if (!name.trim()) {
      setValidationError('Patient name is required.');
      return;
    }
    if (!phone || phone.trim().length < 10) {
      setValidationError('Please enter a valid mobile number (e.g. +91 98111 22334).');
      return;
    }

    if (editingPatientId) {
      updatePatient(editingPatientId, {
        name,
        phone,
        email: email || undefined,
        preferredLanguage,
        dateOfBirth: dateOfBirth || undefined,
        notes: notes || undefined,
        avatarUrl: avatarUrl || undefined,
      });
    } else {
      addPatient({
        name,
        phone,
        email: email || undefined,
        preferredLanguage,
        guardianId: guardian.id,
        dateOfBirth: dateOfBirth || undefined,
        notes: notes || undefined,
        avatarUrl: avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      });
    }

    resetForm();
    setShowAddModal(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Elderly Patients & Language Profiles
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Feature F2: Manage parents or elder family members, mobile contact, and their native mother tongue for voice reminders and videos.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-sm font-sans-ui font-bold shadow flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Elderly Patient</span>
        </button>
      </div>

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {patients.map((patient) => {
          const isActive = patient.id === activePatientId;
          const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === patient.preferredLanguage);

          return (
            <div
              key={patient.id}
              className={`p-6 sm:p-8 rounded-3xl bg-[#1c1815] border-2 transition-all flex flex-col justify-between space-y-6 ${
                isActive
                  ? 'border-[#c3a47b] shadow-2xl shadow-[#c3a47b]/10'
                  : 'border-white/10 hover:border-[#c3a47b]/40'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={patient.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'}
                      alt={patient.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-[#c3a47b]/40"
                    />
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-[#f7f4ee]">
                        {patient.name}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#120f0d] border border-[#c3a47b]/30 text-xs font-sans-ui text-[#c3a47b] mt-1">
                        <span>{langMeta?.flag}</span>
                        <span>{langMeta?.nativeName} ({langMeta?.name})</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(patient)}
                      className="p-2 rounded-xl text-stone-400 hover:text-[#c3a47b] hover:bg-[#26211d]"
                      title="Edit patient"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {patients.length > 1 && (
                      <button
                        onClick={() => deletePatient(patient.id)}
                        className="p-2 rounded-xl text-stone-400 hover:text-red-400 hover:bg-[#26211d]"
                        title="Delete patient"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="mt-5 space-y-2 text-xs font-sans-ui text-[#c7beaf] bg-[#120f0d] p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#c3a47b]" />
                    <span>Mobile: <strong className="text-[#f7f4ee]">{patient.phone}</strong></span>
                  </div>
                  {patient.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#c3a47b]" />
                      <span>Email: {patient.email}</span>
                    </div>
                  )}
                  {patient.dateOfBirth && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#c3a47b]" />
                      <span>Born: {patient.dateOfBirth}</span>
                    </div>
                  )}
                  {patient.notes && (
                    <p className="text-stone-400 pt-1 border-t border-white/5 font-serif italic">
                      "{patient.notes}"
                    </p>
                  )}
                </div>
              </div>

              {/* Active Switcher button */}
              <div className="pt-2 flex items-center justify-between">
                {isActive ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-sans-ui text-emerald-400 font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    <span>Active Profile for Reminders</span>
                  </span>
                ) : (
                  <button
                    onClick={() => setActivePatientId(patient.id)}
                    className="text-xs font-sans-ui text-[#c3a47b] hover:underline"
                  >
                    Select as Active Patient
                  </button>
                )}

                <a
                  href="/patient"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#26211d] hover:bg-[#332a22] text-[#c3a47b] text-xs font-sans-ui font-bold border border-[#c3a47b]/30"
                >
                  Open Tablet Mode ↗
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Patient Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#1c1815] border border-[#c3a47b]/40 rounded-3xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-2xl font-serif font-bold text-[#f7f4ee]">
                {editingPatientId ? 'Edit Patient Profile' : 'Register Elderly Patient'}
              </h3>
              <p className="text-xs font-serif text-[#c7beaf] mt-1">
                Voice prompts and memory videos will automatically adapt to their preferred language.
              </p>
            </div>

            {validationError && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-red-200 text-xs font-sans-ui flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                  Elder's Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Savitri Devi"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                  Mobile Number (Tablet/Phone) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98111 22334"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">
                  Preferred Native Language *
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as Language)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.nativeName} ({l.name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Optional Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elder@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-sans-ui text-sm focus:outline-none focus:border-[#c3a47b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Caretaking Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Prefers morning reminders right after morning tea..."
                  className="w-full p-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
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
                  className="flex-[2] py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-sm shadow"
                >
                  {editingPatientId ? 'Update Patient' : 'Save Patient Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
