'use client';

import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { RiskBadge } from '../ui/RiskBadge';
import { AssessmentReport } from '../../types/domain';
import { downloadReportAsPdf } from '../../lib/pdf/generator';

interface AssessmentReportViewProps {
  report: AssessmentReport;
}

export const AssessmentReportView: React.FC<AssessmentReportViewProps> = ({ report }) => {
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <GlassCard className="max-w-4xl mx-auto space-y-8 p-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">AI Medical Report</span>
          <h1 className="text-2xl font-bold gradient-text mt-0.5">Symptom Risk Assessment Report</h1>
          <p className="text-xs text-slate-400 mt-1">Generated: {new Date(report.createdAt).toLocaleString()}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <GlassButton onClick={() => downloadReportAsPdf(report)} variant="primary" size="sm">
            📄 Download PDF to Device
          </GlassButton>
          <GlassButton onClick={() => downloadReportAsPdf(report)} variant="secondary" size="sm">
            🖨️ Print Report
          </GlassButton>
          <GlassButton onClick={handleShare} variant="secondary" size="sm">
            {copiedShare ? '✓ Link Copied!' : '🔗 Share Link'}
          </GlassButton>
        </div>
      </div>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl glass-panel">
          <span className="text-xs text-slate-400 font-medium">Overall Risk Level</span>
          <div className="mt-2">
            <RiskBadge level={report.overallRiskLevel} />
          </div>
        </div>
        <div className="p-4 rounded-xl glass-panel">
          <span className="text-xs text-slate-400 font-medium">Confidence Score</span>
          <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
            {report.confidenceScore}%
          </div>
        </div>
        <div className="p-4 rounded-xl glass-panel">
          <span className="text-xs text-slate-400 font-medium">Emergency Triage Level</span>
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2">
            {report.emergencyLevel}
          </div>
        </div>
      </div>

      {/* Intake & Timeline */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Intake & Timeline Summary</h3>
        <div className="p-5 rounded-xl glass-panel space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <p><strong>Primary Symptom:</strong> {report.primarySymptom}</p>
          <p><strong>Summary:</strong> {report.intakeSummary}</p>
          <p><strong>Onset Timeline:</strong> {report.symptomsTimeline}</p>
        </div>
      </div>

      {/* Differential Conditions */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Possible Conditions & Reasoning</h3>
        <div className="space-y-3">
          {report.possibleConditions.map((cond) => (
            <div key={cond.id} className="p-5 rounded-xl glass-panel border-l-4 border-blue-500 space-y-2">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                  {cond.name} {cond.icdCode && <span className="text-xs text-slate-400">({cond.icdCode})</span>}
                </h4>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500">
                  {cond.likelihood} ({cond.confidenceScore}%)
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{cond.reasoning}</p>
              <p className="text-[11px] text-slate-400">
                Grounded in: <strong>{cond.guidelineTitle}</strong> ({cond.medicalAuthorityRef})
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor Discussion Questions */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Recommended Questions for Your Doctor</h3>
        <ul className="p-5 rounded-xl glass-panel space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc pl-5">
          {report.doctorQuestions.map((q, idx) => (
            <li key={idx}>{q}</li>
          ))}
        </ul>
      </div>

      {/* Medical Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-200/50 dark:bg-slate-800/50 border border-slate-300/30 dark:border-slate-700/30 text-[11px] text-slate-500 dark:text-slate-400 italic leading-relaxed">
        <strong>Medical Disclaimer:</strong> {report.disclaimer}
      </div>
    </GlassCard>
  );
};
