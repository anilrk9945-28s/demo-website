import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Users, 
  Pill, 
  Mic, 
  Video, 
  Bell, 
  Clock, 
  ExternalLink, 
  LayoutDashboard, 
  History
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { DashboardView } from './DashboardView';
import { PatientsView } from './PatientsView';
import { MedicinesView } from './MedicinesView';
import { VoiceStudioView } from './VoiceStudioView';
import { VideoVaultView } from './VideoVaultView';
import { AlertsView } from './AlertsView';
import { HistoryView } from './HistoryView';
import { AuthModal } from '../../components/AuthModal';

export const GuardianLayout: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'dashboard';

  const { 
    guardian, 
    patients, 
    activePatientId, 
    setActivePatientId, 
    alerts, 
    simulateDoseNow 
  } = useAppStore();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const unreadAlerts = alerts.filter((a) => !a.isRead);

  const setTab = (tab: string) => {
    setSearchParams({ tab });
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients (F2)', icon: Users },
    { id: 'medicines', label: 'Medicines & Schedule (F3-F4)', icon: Pill },
    { id: 'voice', label: 'Voice Studio (F5)', icon: Mic },
    { id: 'videos', label: 'Memories & AI Video (F8-F9)', icon: Video },
    { id: 'alerts', label: 'Caregiver Alerts (F7)', icon: Bell, badge: unreadAlerts.length },
    { id: 'history', label: 'Dose History', icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#120f0d] text-[#f7f4ee] flex flex-col font-serif">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#1c1815]/95 backdrop-blur-md border-b border-[#c3a47b]/20 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Product context */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 text-decoration-none group">
              <span className="w-10 h-10 rounded-2xl bg-[#c3a47b] text-[#120f0d] flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
                स्म
              </span>
              <div>
                <span className="text-2xl font-serif font-black tracking-tight text-[#f7f4ee] block leading-none">
                  Smaran
                </span>
                <span className="text-[10px] font-sans-ui text-[#c3a47b] tracking-wider uppercase block mt-0.5">
                  Voice-First Elder Care
                </span>
              </div>
            </Link>

            {/* Patient Selector Dropdown */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30">
              <Users className="w-3.5 h-3.5 text-[#c3a47b]" />
              <select
                value={activePatientId}
                onChange={(e) => setActivePatientId(e.target.value)}
                className="bg-transparent text-xs font-sans-ui text-[#f7f4ee] font-medium focus:outline-none cursor-pointer"
                aria-label="Select active patient"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#1c1815] text-[#f7f4ee]">
                    {p.name} ({p.preferredLanguage.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Quick Dose Simulator */}
            <button
              onClick={() => simulateDoseNow()}
              className="px-3.5 py-1.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-xs font-sans-ui font-bold shadow flex items-center gap-1.5 transition-all active:scale-95"
              title="Simulate scheduled reminder right now for live demonstration"
            >
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Simulate Dose Time</span>
              <span className="sm:hidden">Simulate</span>
            </button>

            {/* Patient Mode Launcher */}
            <Link
              to="/patient"
              target="_blank"
              className="px-3.5 py-1.5 rounded-xl bg-[#26211d] hover:bg-[#332a22] text-[#c3a47b] hover:text-white border border-[#c3a47b]/30 text-xs font-sans-ui font-semibold flex items-center gap-1.5 transition-all shadow"
            >
              <span>Patient Mode</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {/* Notification Bell */}
            <button
              onClick={() => setTab('alerts')}
              className="relative p-2 rounded-xl text-stone-400 hover:text-[#c3a47b] hover:bg-[#26211d] transition-colors"
              aria-label="Caregiver Alerts"
            >
              <Bell className="w-5 h-5" />
              {unreadAlerts.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#d97757] text-white text-[10px] font-sans-ui font-bold flex items-center justify-center animate-pulse">
                  {unreadAlerts.length}
                </span>
              )}
            </button>

            {/* Guardian Profile Button */}
            <button
              onClick={() => setShowAuthModal(true)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-[#120f0d] hover:bg-[#26211d] border border-white/10 transition-colors"
            >
              <img
                src={guardian.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'}
                alt={guardian.name}
                className="w-6 h-6 rounded-full object-cover border border-[#c3a47b]"
              />
              <span className="hidden sm:inline text-xs font-sans-ui text-[#f7f4ee]">
                {guardian.name}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Sub-Tabs */}
      <nav className="bg-[#171412] border-b border-white/5 px-4 sm:px-8 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`py-3 px-4 text-xs font-sans-ui font-medium flex items-center gap-2 border-b-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'border-[#c3a47b] text-[#c3a47b] font-bold bg-[#c3a47b]/5'
                    : 'border-transparent text-[#c7beaf] hover:text-[#f7f4ee] hover:border-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#d97757] text-white text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Tab View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8">
        {currentTab === 'dashboard' && <DashboardView onNavigateTab={setTab} />}
        {currentTab === 'patients' && <PatientsView />}
        {currentTab === 'medicines' && <MedicinesView />}
        {currentTab === 'voice' && <VoiceStudioView />}
        {currentTab === 'videos' && <VideoVaultView />}
        {currentTab === 'alerts' && <AlertsView />}
        {currentTab === 'history' && <HistoryView />}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
};
