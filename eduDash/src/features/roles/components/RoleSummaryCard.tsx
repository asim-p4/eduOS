import React from 'react';
import { Control, useWatch } from 'react-hook-form';
import { AddRoleFormValues } from '../types/roles';

interface RoleSummaryCardProps {
  control: Control<AddRoleFormValues>;
  totalModulesCount: number;
}

export const RoleSummaryCard: React.FC<RoleSummaryCardProps> = ({
  control,
  totalModulesCount,
}) => {
  // Isolated subscriptions: ONLY this card re-renders when department or permissions change
  const watchedPermissions = useWatch({
    control,
    name: 'permissions',
  });

  const watchedDepartment = useWatch({
    control,
    name: 'department',
  });

  // Calculate live statistics inside this isolated component
  const modulesSelectedCount = Object.keys(watchedPermissions).length;
  const permissionsCount = Object.values(watchedPermissions).reduce(
    (sum, actions) => sum + (actions?.length || 0),
    0
  );

  // Strip " Dashboard" suffix for clean dashboard display if present
  const displayDashboard = watchedDepartment
    ? watchedDepartment.replace(/ Dashboard$/i, '')
    : 'None selected';

  return (
    <div className="space-y-3">
      {/* Title */}
      <h2 className="text-base font-bold text-content-main tracking-tight">
        Role summary
      </h2>

      {/* 1. Role Stats Box */}
      <div className="bg-app rounded-xl p-4 space-y-2.5 text-xs">
        {/* Type */}
        <div className="flex items-center justify-between">
          <span className="text-content-subtle">Type</span>
          <span className="font-semibold text-content-main">Custom role</span>
        </div>

        {/* Modules selected */}
        <div className="flex items-center justify-between">
          <span className="text-content-subtle">Modules selected</span>
          <span className="font-semibold text-content-main">
            {modulesSelectedCount} of {totalModulesCount}
          </span>
        </div>

        {/* Permissions enabled */}
        <div className="flex items-center justify-between">
          <span className="text-content-subtle">Permissions</span>
          <span className="font-semibold text-content-main">
            {permissionsCount} enabled
          </span>
        </div>

        {/* Dashboard */}
        <div className="flex items-center justify-between">
          <span className="text-content-subtle">Dashboard</span>
          <span className={`font-semibold ${watchedDepartment ? 'text-content-main' : 'text-content-subtle italic'}`}>
            {displayDashboard}
          </span>
        </div>
      </div>

      {/* 2. Permission Dependencies Notice Box */}
      <div className="bg-app rounded-xl p-4 space-y-1">
        <h3 className="text-xs font-bold text-content-main">
          Permission dependencies
        </h3>
        <p className="text-xs text-content-subtle leading-relaxed font-normal">
          Manage / Approve automatically includes View.
        </p>
      </div>
    </div>
  );
};
