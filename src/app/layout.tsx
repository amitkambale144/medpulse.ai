import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'MedPulse AI — AI Medical Symptom & Risk Assessment System',
  description: 'Clinical-grade AI medical symptom intake, emergency red-flag triage, and downloadable clinical risk reports grounded in AHA, ESC, and NICE guidelines.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
