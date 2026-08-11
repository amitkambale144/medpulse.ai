'use client';

import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { RiskBadge } from '../ui/RiskBadge';
import { AssessmentReport } from '../../types/domain';
import { downloadReportAsPdf } from '../../lib/pdf/generator';

interface PatientDashboardProps {
  patientName?: string;
  recentAssessments?: AssessmentReport[];
  onStartNewAssessment?: () => void;
  onSelectReport?: (report: AssessmentReport) => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  patientName = 'Sarah',
  recentAssessments = [],
  onStartNewAssessment,
  onSelectReport,
}) => {
  const sampleHistory: AssessmentReport[] = recentAssessments.length > 0 ? recentAssessments : [
    {
      id: 'rep_01',
      sessionId: 'sess_01',
      patientName: 'Sarah Connor',
      patientAge: 34,
      patientGender: 'female',
      primarySymptom: 'Chest Pressure & Diaphoresis',
      intakeSummary: 'Substernal chest discomfort radiating to arm.',
      symptomsTimeline: 'Onset 2 hours ago.',
      overallRiskLevel: 'Critical',
      emergencyLevel: 'CRITICAL - Emergency Department',
      confidenceScore: 94,
      possibleConditions: [],
      matchedRedFlags: ['Acute Coronary Syndrome'],
      lifestyleFactors: [],
      medicalHistorySummary: [],
      recommendations: ['Call 911 / EMS immediately.'],
      nextSteps: ['ED transport'],
      emergencyActions: [],
      doctorQuestions: [],
      disclaimer: 'Triage decision support only.',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'rep_02',
      sessionId: 'sess_02',
      patientName: 'Sarah Connor',
      patientAge: 34,
      patientGender: 'female',
      primarySymptom: 'Seasonal Wheezing',
      intakeSummary: 'Mild shortness of breath during spring pollen peak.',
      symptomsTimeline: 'Onset 3 days ago.',
      overallRiskLevel: 'Yellow',
      emergencyLevel: 'Low - Contact Primary Care Provider',
      confidenceScore: 82,
      possibleConditions: [],
      matchedRedFlags: [],
      lifestyleFactors: [],
      medicalHistorySummary: [],
      recommendations: ['Use prescribed rescue inhaler.'],
      nextSteps: ['Follow up with PCP'],
      emergencyActions: [],
      doctorQuestions: [],
      disclaimer: 'Informational only.',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <GlassCard className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 bg-gradient-to-r from-blue-600/10 via-cyan-500/10 to-transparent">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">Patient Command Hub</span>
          <h1 className="text-3xl font-extrabold gradient-text mt-1">Welcome back, {patientName}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track your health assessment history, review clinical reports, and manage profile records.
          </p>
        </div>
        {onStartNewAssessment && (
          <GlassButton onClick={onStartNewAssessment} variant="primary" size="lg">
            🩺 Start New Symptom Assessment
          </GlassButton>
        )}
      </GlassCard>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="space-y-1">
          <span className="text-xs font-medium text-slate-400">Total Assessments</span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">{sampleHistory.length}</div>
          <p className="text-[11px] text-slate-500">Recorded clinical intake sessions</p>
        </GlassCard>

        <GlassCard className="space-y-1">
          <span className="text-xs font-medium text-slate-400">Latest Risk Status</span>
          <div className="pt-2">
            <RiskBadge level={sampleHistory[0]?.overallRiskLevel || 'Green'} />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">From last assessment on {new Date(sampleHistory[0]?.createdAt).toLocaleDateString()}</p>
        </GlassCard>

        <GlassCard className="space-y-1">
          <span className="text-xs font-medium text-slate-400">Health Profile Completeness</span>
          <div className="text-3xl font-extrabold text-emerald-500">92%</div>
          <p className="text-[11px] text-slate-500">Demographics, Allergies & Medications recorded</p>
        </GlassCard>
      </div>

      {/* Assessment History */}
      <GlassCard className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Assessment History & Reports</h3>
            <p className="text-xs text-slate-400">View detailed reports or re-download PDF files directly to your device.</p>
          </div>
        </div>

        <div className="space-y-4">
          {sampleHistory.map((rep) => (
            <div
              key={rep.id}
              className="p-5 rounded-2xl glass-panel hover:border-blue-500/40 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{rep.primarySymptom}</span>
                  <RiskBadge level={rep.overallRiskLevel} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{rep.intakeSummary}</p>
                <p className="text-[11px] text-slate-400">Date: {new Date(rep.createdAt).toLocaleString()}</p>
              </div>

              <div className="flex items-center gap-2">
                {onSelectReport && (
                  <GlassButton onClick={() => onSelectReport(rep)} variant="secondary" size="sm">
                    View Report
                  </GlassButton>
                )}
                <GlassButton onClick={() => downloadReportAsPdf(rep)} variant="primary" size="sm">
                  📄 PDF Download
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
