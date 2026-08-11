/**
 * MedPulse AI - Browser-side Direct PDF & Print Document Compiler
 */

import { AssessmentReport } from '../../types/domain';

export function downloadReportAsPdf(report: AssessmentReport): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download your PDF report.');
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>MedPulse_Assessment_Report_${report.sessionId.slice(0, 8)}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 40px; line-height: 1.5; }
          .header { border-bottom: 2px solid #2563eb; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
          .title { font-size: 24px; font-weight: bold; color: #1e3a8a; margin: 0; }
          .subtitle { font-size: 12px; color: #64748b; margin-top: 4px; }
          .risk-badge { display: inline-block; padding: 6px 16px; font-weight: bold; font-size: 14px; border-radius: 20px; text-transform: uppercase; }
          .risk-Green { background: #d1fae5; color: #065f46; }
          .risk-Yellow { background: #fef3c7; color: #92400e; }
          .risk-Orange { background: #ffedd5; color: #9a3412; }
          .risk-Red { background: #fee2e2; color: #991b1b; }
          .risk-Critical { background: #e11d48; color: #ffffff; animation: pulse 1s infinite; }
          .section { margin-bottom: 24px; background: #f8fafc; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0; }
          .section-title { font-size: 14px; font-weight: bold; text-transform: uppercase; color: #475569; letter-spacing: 0.5px; margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .item-title { font-weight: bold; font-size: 14px; color: #0f172a; }
          .item-desc { font-size: 13px; color: #475569; }
          .disclaimer { font-size: 11px; color: #94a3b8; font-style: italic; border-top: 1px solid #e2e8f0; padding-top: 12px; margin-top: 32px; }
          ul { margin: 0; padding-left: 20px; font-size: 13px; color: #334155; }
          li { margin-bottom: 4px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <h1 class="title">MedPulse AI — Clinical Symptom Assessment Report</h1>
            <p class="subtitle">Generated on ${new Date(report.createdAt).toLocaleString()} | Session: #${report.sessionId.slice(0, 8)}</p>
          </div>
          <div class="risk-badge risk-${report.overallRiskLevel}">
            ${report.overallRiskLevel} Risk
          </div>
        </div>

        <div class="section grid">
          <div>
            <p class="item-title">Patient Profile</p>
            <p class="item-desc">Name: ${report.patientName} | Age: ${report.patientAge} | Gender: ${report.patientGender}</p>
          </div>
          <div>
            <p class="item-title">Primary Symptom</p>
            <p class="item-desc">${report.primarySymptom}</p>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">Intake & Timeline Summary</h3>
          <p class="item-desc"><strong>Intake Summary:</strong> ${report.intakeSummary}</p>
          <p class="item-desc"><strong>Timeline:</strong> ${report.symptomsTimeline}</p>
        </div>

        <div class="section">
          <h3 class="section-title">Possible Conditions & Clinical Reasoning</h3>
          ${report.possibleConditions.map((cond) => `
            <div style="margin-bottom: 12px;">
              <div style="display:flex; justify-between; align-items:center;">
                <span class="item-title">${cond.name} ${cond.icdCode ? `(${cond.icdCode})` : ''}</span>
                <span style="font-size:12px; font-weight:bold; color:#2563eb;">Likelihood: ${cond.likelihood} (${cond.confidenceScore}%)</span>
              </div>
              <p class="item-desc" style="margin:4px 0;">Reasoning: ${cond.reasoning}</p>
              <p class="item-desc" style="font-size:11px; color:#64748b;">Guideline Reference: ${cond.guidelineTitle} (${cond.medicalAuthorityRef})</p>
            </div>
          `).join('')}
        </div>

        <div class="section">
          <h3 class="section-title">Recommendations & Next Steps</h3>
          <ul>
            ${report.recommendations.map((rec) => `<li>${rec}</li>`).join('')}
          </ul>
        </div>

        <div class="section">
          <h3 class="section-title">Questions to Ask Your Doctor</h3>
          <ul>
            ${report.doctorQuestions.map((q) => `<li>${q}</li>`).join('')}
          </ul>
        </div>

        <div class="disclaimer">
          <strong>Medical Disclaimer:</strong> ${report.disclaimer}
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
