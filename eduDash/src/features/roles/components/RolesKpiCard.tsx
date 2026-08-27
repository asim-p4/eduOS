import React from 'react';
import { LucideIcon } from 'lucide-react';

interface RolesKpiCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: LucideIcon;
  accent: 'blue' | 'green' | 'purple' | 'amber';
}

const ACCENT_COLORS = {
  blue: 'text-blue-600',
  green: 'text-emerald-600',
  purple: 'text-purple-600',
  amber: 'text-amber-500',
};

export const RolesKpiCard: React.FC<RolesKpiCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent,
}) => {
  const iconColor = ACCENT_COLORS[accent];

  return (
    <div className="p-5 bg-card  border border-secondary rounded-2xl flex flex-col justify-between transition-all hover:shadow-xs">
      {/* Top Row: Title + Colored Corner Icon */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold tracking-wider text-content-muted uppercase">
          {title}
        </span>
        <Icon className={`w-8 h-8 stroke-[1.8] ${iconColor}`} />
      </div>

      {/* Bottom Row: Big Bold Metric + Subtitle */}
      <div className="mt-3">
        <div className="text-3xl font-bold text-content-main tracking-tight">
          {value}
        </div>
        <p className="text-xs text-content-subtle mt-1 font-medium">
          {subtitle}
        </p>
      </div>
    </div>
  );
};
