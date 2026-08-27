import React from 'react';
import { Shield, Users, LayoutGrid, Star } from 'lucide-react';
import { RolesKpiData } from '../types/roles';
import { RolesKpiCard } from './RolesKpiCard';

interface RolesKpiGridProps {
  kpi: RolesKpiData;
}

export const RolesKpiGrid: React.FC<RolesKpiGridProps> = ({ kpi }) => {
  const kpiItems = [
    {
      id: 'total-roles',
      title: 'TOTAL ROLES',
      value: kpi.totalRoles.count,
      subtitle: `${kpi.totalRoles.systemCount} system · ${kpi.totalRoles.customCount} custom`,
      icon: Shield,
      accent: 'blue' as const,
    },
    {
      id: 'assigned-users',
      title: 'ASSIGNED USERS',
      value: kpi.assignedUsers.count,
      subtitle: kpi.assignedUsers.subtitle,
      icon: Users,
      accent: 'green' as const,
    },
    {
      id: 'permission-modules',
      title: 'PERMISSION MODULES',
      value: kpi.permissionModules.count,
      subtitle: kpi.permissionModules.subtitle,
      icon: LayoutGrid,
      accent: 'purple' as const,
    },
    {
      id: 'custom-roles',
      title: 'CUSTOM ROLES',
      value: kpi.customRoles.count,
      subtitle: kpi.customRoles.subtitle,
      icon: Star,
      accent: 'amber' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiItems.map((item) => (
        <RolesKpiCard
          key={item.id}
          title={item.title}
          value={item.value}
          subtitle={item.subtitle}
          icon={item.icon}
          accent={item.accent}
        />
      ))}
    </div>
  );
};
