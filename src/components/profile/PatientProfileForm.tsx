'use client';

import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { PatientProfile } from '../../types/domain';

interface PatientProfileFormProps {
  initialProfile?: Partial<PatientProfile>;
  onSave?: (profile: PatientProfile) => void;
}

export const PatientProfileForm: React.FC<PatientProfileFormProps> = ({
  initialProfile,
  onSave,
}) => {
  const [profile, setProfile] = useState<Partial<PatientProfile>>({
    age: initialProfile?.age || 34,
    gender: initialProfile?.gender || 'female',
    heightCm: initialProfile?.heightCm || 168,
    weightKg: initialProfile?.weightKg || 62,
    bloodType: initialProfile?.bloodType || 'A+',
    chronicConditions: initialProfile?.chronicConditions || ['Asthma (Mild)'],
    currentMedications: initialProfile?.currentMedications || ['Albuterol Inhaler'],
    allergies: initialProfile?.allergies || ['Penicillin'],
    smokingStatus: initialProfile?.smokingStatus || 'never',
    alcoholUsage: initialProfile?.alcoholUsage || 'occasional',
    exerciseFrequency: initialProfile?.exerciseFrequency || 'moderate',
    emergencyContactName: initialProfile?.emergencyContactName || 'John Connor',
    emergencyContactPhone: initialProfile?.emergencyContactPhone || '+1-555-0199',
  });

  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage('');

    setTimeout(() => {
      setSaving(false);
      setSuccessMessage('Health profile updated successfully!');
      if (onSave) {
        onSave(profile as PatientProfile);
      }
    }, 600);
  };

  return (
    <GlassCard className="max-w-3xl mx-auto space-y-6">
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="text-2xl font-bold gradient-text">Patient Health Profile</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Keep your medical history up to date for precise AI risk evaluation.
        </p>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
          ✓ {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Demographics */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Demographics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Age</label>
              <input
                type="number"
                value={profile.age || ''}
                onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                className="w-full glass-input"
                min={1}
                max={120}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Gender</label>
              <select
                value={profile.gender || 'female'}
                onChange={(e) => setProfile({ ...profile, gender: e.target.value as any })}
                className="w-full glass-input"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="prefer_not_to_say">Prefer not to say</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Blood Type</label>
              <input
                type="text"
                value={profile.bloodType || ''}
                onChange={(e) => setProfile({ ...profile, bloodType: e.target.value })}
                className="w-full glass-input"
                placeholder="e.g. A+"
              />
            </div>
          </div>
        </div>

        {/* Chronic Conditions & Medications */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Medical History</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Chronic Conditions (Comma separated)
              </label>
              <input
                type="text"
                value={profile.chronicConditions?.join(', ') || ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    chronicConditions: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full glass-input"
                placeholder="Asthma, Hypertension, Diabetes"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Current Medications (Comma separated)
              </label>
              <input
                type="text"
                value={profile.currentMedications?.join(', ') || ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    currentMedications: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="w-full glass-input"
                placeholder="Albuterol, Aspirin 81mg"
              />
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Contact Name</label>
              <input
                type="text"
                value={profile.emergencyContactName || ''}
                onChange={(e) => setProfile({ ...profile, emergencyContactName: e.target.value })}
                className="w-full glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Phone Number</label>
              <input
                type="tel"
                value={profile.emergencyContactPhone || ''}
                onChange={(e) => setProfile({ ...profile, emergencyContactPhone: e.target.value })}
                className="w-full glass-input"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200/40 dark:border-slate-800/40">
          <GlassButton type="submit" variant="primary" disabled={saving}>
            {saving ? 'Saving Profile...' : 'Save Health Profile'}
          </GlassButton>
        </div>
      </form>
    </GlassCard>
  );
};
