'use client';

import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { EmergencyTakeoverData } from '../../types/domain';

interface EmergencyModalProps {
  data: EmergencyTakeoverData;
  onDismiss?: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ data, onDismiss }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in">
      <GlassCard className="max-w-xl w-full border-2 border-rose-500/50 bg-slate-900/90 text-white space-y-6 shadow-2xl shadow-rose-950/50">
        {/* Banner */}
        <div className="flex items-center gap-3 border-b border-rose-500/30 pb-4">
          <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center text-white text-2xl font-bold animate-pulse shadow-lg shadow-rose-600/50">
            🚨
          </div>
          <div>
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full">
              Critical Emergency Takeover
            </span>
            <h2 className="text-xl font-bold text-white mt-1">{data.redFlagName}</h2>
          </div>
        </div>

        {/* Core Warning Text */}
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-100 text-sm leading-relaxed font-medium">
          "{data.message}"
        </div>

        {/* Immediate Action Steps */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400">Immediate Recommended Action</h4>
          <p className="text-sm text-slate-200">{data.immediateAction}</p>
        </div>

        {/* Hotline Numbers */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Emergency Contact Hotlines</h4>
          <div className="grid grid-cols-3 gap-2">
            {data.hotlineNumbers.map((num, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-center font-bold text-sm text-white"
              >
                {num}
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Call Button */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
          <a
            href="tel:911"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-base shadow-xl shadow-rose-600/30 hover:scale-[1.02] transition-all text-center"
          >
            📞 Call Emergency Services (911)
          </a>
          {onDismiss && (
            <GlassButton onClick={onDismiss} variant="secondary" size="md">
              Acknowledge & View Report
            </GlassButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
};
