'use client';

import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';
import { SymptomIntakeChat } from '../components/assessment/SymptomIntakeChat';
import { EmergencyModal } from '../components/assessment/EmergencyModal';
import { AssessmentReportView } from '../components/reports/AssessmentReportView';
import { PatientDashboard } from '../components/dashboard/PatientDashboard';
import { AdminPanel } from '../components/admin/AdminPanel';
import { PatientProfileForm } from '../components/profile/PatientProfileForm';
import { AssessmentReport, EmergencyTakeoverData, SymptomAnswer } from '../types/domain';
import { RiskAnalyzer } from '../lib/engine/RiskAnalyzer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'landing' | 'assessment' | 'report' | 'dashboard' | 'profile' | 'admin'>('landing');
  const [emergencyData, setEmergencyData] = useState<EmergencyTakeoverData | null>(null);
  const [activeReport, setActiveReport] = useState<AssessmentReport | null>(null);

  const riskAnalyzer = new RiskAnalyzer();

  const handleAssessmentComplete = (answers: SymptomAnswer[], primarySymptom: string) => {
    const reportData = riskAnalyzer.analyzeAssessment(primarySymptom, answers);
    const fullReport: AssessmentReport = {
      id: `rep_${Date.now()}`,
      sessionId: `sess_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...(reportData as any),
    };

    setActiveReport(fullReport);
    setActiveTab('report');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Emergency Modal Takeover */}
      {emergencyData && (
        <EmergencyModal
          data={emergencyData}
          onDismiss={() => {
            setEmergencyData(null);
            setActiveTab('report');
          }}
        />
      )}

      {/* Top Glass Navigation Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between backdrop-blur-xl">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-blue-500/30">
            MP
          </div>
          <div>
            <h1 className="text-lg font-extrabold gradient-text leading-none">MedPulse AI</h1>
            <p className="text-[10px] text-slate-400 mt-0.5">Clinical Risk & Symptom Intelligence</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-white/10">
          {(['landing', 'assessment', 'dashboard', 'profile', 'admin'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl capitalize transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab === 'landing' ? 'Home' : tab}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto">
        {activeTab === 'landing' && (
          <div className="space-y-12 text-center py-12">
            <div className="max-w-3xl mx-auto space-y-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                Grounded in AHA • ESC • NICE Guidelines
              </span>
              <h1 className="text-4xl md:text-6xl font-black gradient-text tracking-tight leading-tight">
                AI Clinical Symptom Intake & Risk Assessment
              </h1>
              <p className="text-lg text-slate-300 font-normal leading-relaxed">
                Empathetic, human-like intake conversation with immediate red-flag emergency detection, 5-tier risk scoring, and downloadable PDF clinical reports.
              </p>
              <div className="flex justify-center gap-4 pt-4">
                <GlassButton onClick={() => setActiveTab('assessment')} variant="primary" size="lg">
                  🩺 Begin Symptom Intake
                </GlassButton>
                <GlassButton onClick={() => setActiveTab('dashboard')} variant="secondary" size="lg">
                  📊 View Patient Dashboard
                </GlassButton>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              <GlassCard className="text-left space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-xl">
                  💬
                </div>
                <h3 className="text-lg font-bold text-white">Human-Like Intake</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Adaptive dialogue asking questions one by one based on clinical rule trees rather than hardcoded forms.
                </p>
              </GlassCard>

              <GlassCard className="text-left space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 text-xl">
                  🚨
                </div>
                <h3 className="text-lg font-bold text-white">Emergency Detection</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Instant takeover triggers for Acute Coronary Syndrome, Stroke FAST, Severe Dyspnea, and Sepsis.
                </p>
              </GlassCard>

              <GlassCard className="text-left space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xl">
                  📄
                </div>
                <h3 className="text-lg font-bold text-white">Device PDF Download</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Compile and export dual-column clinical assessment reports directly to your local device.
                </p>
              </GlassCard>
            </div>
          </div>
        )}

        {activeTab === 'assessment' && (
          <div className="py-6">
            <SymptomIntakeChat
              patientName="Sarah"
              onAssessmentComplete={handleAssessmentComplete}
              onEmergencyTrigger={(emergency) => setEmergencyData(emergency)}
            />
          </div>
        )}

        {activeTab === 'report' && activeReport && (
          <div className="py-6">
            <AssessmentReportView report={activeReport} />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="py-6">
            <PatientDashboard
              patientName="Sarah Connor"
              onStartNewAssessment={() => setActiveTab('assessment')}
              onSelectReport={(rep) => {
                setActiveReport(rep);
                setActiveTab('report');
              }}
            />
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="py-6">
            <PatientProfileForm />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="py-6">
            <AdminPanel />
          </div>
        )}
      </main>
    </div>
  );
}
