import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { RolesKpiData } from '../types/roles';
import { useRoles } from '../hooks/useRoles';
import { useModules } from '../hooks/useModules';
import { PageHeader } from '@/components/header/PageHeader';
import { Button } from '@/components/common/Button';
import { RolesKpiGrid } from '../components/RolesKpiGrid';
import { RolesTableCard } from '../components/RolesTableCard';

export const RolesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Live TanStack Query hooks (roles & modules)
  const { data: roles = [], isLoading } = useRoles();
  const { data: modules = [] } = useModules();

  // Dynamically compute KPI data directly from server state
  const kpiData = useMemo<RolesKpiData>(() => {
    const systemCount = roles.filter((r) => r.type === 'System').length;
    const customCount = roles.filter((r) => r.type === 'Custom').length;
    const assignedUsers = roles.reduce(
      (sum, r) => sum + (r.usersCount || 0),
      0
    );

    return {
      totalRoles: {
        count: roles.length,
        systemCount,
        customCount,
      },
      assignedUsers: {
        count: assignedUsers,
        subtitle: 'Across active roles',
      },
      permissionModules: {
        count: modules.length || 18,
        subtitle: 'Role-enabled modules',
      },
      customRoles: {
        count: customCount,
        subtitle: 'Editable by Super Admin',
      },
    };
  }, [roles, modules]);

  const handleAddRole = () => {
    navigate('/roles/create');
  };

  return (
    <div className="bg-app space-y-5">
      {/* 1. Dynamic Header with Search & Reusable Button */}
      <PageHeader
        title="Roles & Permissions"
        subtitle="Create, manage and review role-based access across EduOS."
      >
        <div className="relative w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles..."
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>

        <Button variant="primary" icon={Plus} onClick={handleAddRole}>
          Add Role
        </Button>
      </PageHeader>

      {/* 2. Dynamic KPI Metric Cards */}
      <RolesKpiGrid kpi={kpiData} />

      {/* 3. Isolated Roles Table Card (Includes live data, filters, and pagination) */}
      <RolesTableCard roles={roles} globalFilter={searchQuery} isLoading={isLoading} />
    </div>
  );
};
