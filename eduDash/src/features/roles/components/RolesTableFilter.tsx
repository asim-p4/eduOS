import React from 'react';
import { RoleTypeFilter, RoleStatusFilter } from '../types/roles';

interface RolesTableFilterProps {
  totalCount: number;
  activeCount: number;
  inactiveCount: number;
  typeFilter: RoleTypeFilter;
  statusFilter: RoleStatusFilter;
  onTypeFilterChange: (type: RoleTypeFilter) => void;
  onStatusFilterToggle: () => void;
}

export const RolesTableFilter: React.FC<RolesTableFilterProps> = ({
  totalCount,
  activeCount,
  inactiveCount,
  typeFilter,
  statusFilter,
  onTypeFilterChange,
  onStatusFilterToggle,
}) => {
  const isTypeActive = (type: RoleTypeFilter) => typeFilter === type;
  const isActiveOnly = statusFilter === 'active';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
      {/* Title & Stats */}
      <div>
        <h2 className="text-lg font-bold text-content-main">All Roles</h2>
        <p className="text-xs text-content-subtle mt-0.5">
          {totalCount} roles configured · {activeCount} active · {inactiveCount} inactive
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2">
        {/* All Types / System / Custom Filter */}
        <button
          type="button"
          onClick={() => {
            const nextType = typeFilter === 'all' ? 'system' : typeFilter === 'system' ? 'custom' : 'all';
            onTypeFilterChange(nextType);
          }}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors outline-none focus:outline-none ${typeFilter === 'all'
            ? 'bg-card border-divider text-content-body hover:bg-hoverbg'
            : 'bg-brand-bg border-brand/20 text-brand'
            }`}
        >
          {typeFilter === 'all' ? 'All types' : typeFilter === 'system' ? 'System only' : 'Custom only'}
        </button>

        {/* Active Only Filter */}
        <button
          type="button"
          onClick={onStatusFilterToggle}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors outline-none focus:outline-none ${isActiveOnly
            ? 'bg-brand-bg border-brand/20 text-brand'
            : 'bg-card border-divider text-content-body hover:bg-hoverbg'
            }`}
        >
          Active only
        </button>
      </div>
    </div>
  );
};
