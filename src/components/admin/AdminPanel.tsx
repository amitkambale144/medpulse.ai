'use client';

import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { RiskBadge } from '../ui/RiskBadge';

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'rules' | 'audit'>('analytics');

  const [users, setUsers] = useState([
    { id: 'usr_01', name: 'Dr. Sarah Jenkins', email: 'admin@medpulse.ai', role: 'admin', status: 'Active' },
    { id: 'usr_02', name: 'Sarah Connor', email: 'patient@medpulse.ai', role: 'patient', status: 'Active' },
    { id: 'usr_03', name: 'Dr. Michael Chang', email: 'mchang@hospital.org', role: 'physician', status: 'Active' },
  ]);

  const [rules, setRules] = useState([
    { id: 'rule_acs_01', name: 'AHA Acute Coronary Syndrome', authority: 'AHA', category: 'Cardiovascular', active: true, baseConfidence: 90 },
    { id: 'rule_stroke_01', name: 'NIH Stroke FAST Protocol', authority: 'NIH', category: 'Neurological', active: true, baseConfidence: 95 },
    { id: 'rule_sepsis_01', name: 'NICE NG51 Sepsis Triage', authority: 'NICE', category: 'Systemic', active: true, baseConfidence: 88 },
  ]);

  const auditLogs = [
    { id: 'log_01', user: 'admin@medpulse.ai', action: 'UPDATE_MEDICAL_RULE', resource: 'rule_acs_01', ip: '192.168.1.1', time: '10 mins ago' },
    { id: 'log_02', user: 'patient@medpulse.ai', action: 'COMPLETE_ASSESSMENT', resource: 'sess_99', ip: '10.0.0.4', time: '1 hour ago' },
    { id: 'log_03', user: 'system', action: 'RATE_LIMIT_TRIGGER', resource: 'auth_endpoint', ip: '185.220.101.5', time: '3 hours ago' },
  ];

  const handleRoleChange = (userId: string, newRole: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
  };

  const handleToggleRule = (ruleId: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, active: !r.active } : r))
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <GlassCard className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">System Governance</span>
          <h1 className="text-3xl font-extrabold gradient-text mt-1">Admin Control Center</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage users, monitor security audit logs, and configure live medical rules.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-slate-200/50 dark:bg-slate-800/50">
          {(['analytics', 'users', 'rules', 'audit'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold rounded-lg capitalize transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <GlassCard>
              <span className="text-xs font-medium text-slate-400">Total Users</span>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">1,248</div>
              <span className="text-[10px] text-emerald-500 font-semibold">+12% this week</span>
            </GlassCard>
            <GlassCard>
              <span className="text-xs font-medium text-slate-400">Assessments Run</span>
              <div className="text-3xl font-extrabold text-blue-500 mt-1">4,892</div>
              <span className="text-[10px] text-slate-400">99.4% completed</span>
            </GlassCard>
            <GlassCard>
              <span className="text-xs font-medium text-slate-400">Red-Flag Emergencies</span>
              <div className="text-3xl font-extrabold text-rose-500 mt-1">142</div>
              <span className="text-[10px] text-rose-400 font-semibold">Triage takeovers triggered</span>
            </GlassCard>
            <GlassCard>
              <span className="text-xs font-medium text-slate-400">System Uptime</span>
              <div className="text-3xl font-extrabold text-emerald-500 mt-1">99.98%</div>
              <span className="text-[10px] text-slate-400">Sub-200ms latency</span>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <GlassCard className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">User Role Governance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/50 dark:border-slate-800/50 text-slate-400 uppercase tracking-wider">
                  <th className="pb-3">User</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/30 dark:divide-slate-800/30">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">{u.name}</td>
                    <td className="py-3 text-slate-500">{u.email}</td>
                    <td className="py-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="glass-input py-1 text-xs"
                      >
                        <option value="patient">patient</option>
                        <option value="physician">physician</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-3"><span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">{u.status}</span></td>
                    <td className="py-3 text-right">
                      <GlassButton size="sm" variant="ghost">Edit</GlassButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Medical Rules Tab */}
      {activeTab === 'rules' && (
        <GlassCard className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Clinical Knowledge Base & Rules</h3>
          <div className="space-y-3">
            {rules.map((r) => (
              <div key={r.id} className="p-4 rounded-xl glass-panel flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{r.name}</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-500/10 text-blue-500">{r.authority}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Category: {r.category} | Base Confidence: {r.baseConfidence}%</p>
                </div>
                <GlassButton onClick={() => handleToggleRule(r.id)} variant={r.active ? 'primary' : 'secondary'} size="sm">
                  {r.active ? 'Active' : 'Disabled'}
                </GlassButton>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Audit Logs Tab */}
      {activeTab === 'audit' && (
        <GlassCard className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Security Audit Logs</h3>
          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl glass-panel flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-blue-500">{log.action}</span>
                  <span className="text-slate-400 mx-2">by {log.user}</span>
                  <span className="text-slate-500">[{log.resource}]</span>
                </div>
                <div className="text-slate-400 font-mono">
                  {log.ip} • {log.time}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
};
