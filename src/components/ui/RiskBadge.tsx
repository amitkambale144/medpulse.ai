import React from 'react';
import { RiskLevel, RISK_LEVEL_CONFIG } from '../../lib/medical/guidelines';

interface RiskBadgeProps {
  level: RiskLevel;
  showIcon?: boolean;
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  showIcon = true,
  className = '',
}) => {
  const config = RISK_LEVEL_CONFIG[level] || RISK_LEVEL_CONFIG.Green;

  const icons: Record<RiskLevel, string> = {
    Green: '🟢',
    Yellow: '🟡',
    Orange: '🟠',
    Red: '🔴',
    Critical: '🚨',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-md shadow-sm transition-all ${config.badgeClass} ${className}`}
    >
      {showIcon && <span>{icons[level]}</span>}
      <span>{level} Risk</span>
    </span>
  );
};
