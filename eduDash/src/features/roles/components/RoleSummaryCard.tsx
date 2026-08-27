import React from 'react';

interface RoleSummaryCardProps {
  modulesSelectedCount: number;
  totalModulesCount: number;
  permissionsCount: number;
  selectedDepartment: string;
}

export const RoleSummaryCard: React.FC<RoleSummaryCardProps> = ({
  modulesSelectedCount,
  totalModulesCount,
  permissionsCount,
  selectedDepartment,
}) => {
  // Strip " Dashboard" suffix for clean dashboard display if present
  const displayDashboard = selectedDepartment
    ? selectedDepartment.replace(/ Dashboard$/i, '')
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
          <span className={`font-semibold ${selectedDepartment ? 'text-content-main' : 'text-content-subtle italic'}`}>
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
