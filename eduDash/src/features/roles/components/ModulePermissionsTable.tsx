import React, { useMemo } from 'react';
import { UseFormSetValue, Control, useWatch } from 'react-hook-form';
import { ColumnDef } from '@tanstack/react-table';
import {
  AddRoleFormValues,
  ModulePermission,
  PermissionAction,
} from '../types/roles';
import { useModules } from '../hooks/useModules';
import { DataTable } from './DataTable';

interface ModulePermissionsTableProps {
  control: Control<AddRoleFormValues>;
  setValue: UseFormSetValue<AddRoleFormValues>;
}

const ACTIONS: PermissionAction[] = [
  'view',
  'create',
  'edit',
  'delete',
  'manage',
];

export const ModulePermissionsTable: React.FC<ModulePermissionsTableProps> = ({
  control,
  setValue,
}) => {
  // Live system modules from backend API
  const { data: modules = [] } = useModules();

  // Live reactive watch of clean array-based permissions: { "Attendance": ["view", "edit"] }
  const permissions = useWatch({
    control,
    name: 'permissions',
  });

  // Check if all actions across all modules are selected
  const isAllSelected = modules.length > 0 && modules.every((mod) =>
    ACTIONS.every((act) => permissions[mod.name]?.includes(act))
  );

  console.log("rendering module permission");

  const handleSelectAllToggle = () => {
    if (isAllSelected) {
      // Clear all: reset back to clean empty object silently
      setValue('permissions', {});
      return;
    }

    // Select all: set each module to have all 5 actions silently
    const updatedPermissions: Record<string, PermissionAction[]> = {};
    modules.forEach((mod) => {
      updatedPermissions[mod.name] = [...ACTIONS];
    });

    setValue('permissions', updatedPermissions);
  };

  const handlePermissionChange = (
    moduleName: string,
    action: PermissionAction,
    checked: boolean
  ) => {
    const currentActions = new Set<PermissionAction>(permissions[moduleName]);

    if (checked) {
      currentActions.add(action);
      // 1. If any action is enabled, auto-include view
      if (action !== 'view') {
        currentActions.add('view');
      }
    } else {
      // 2. If view is unchecked, disable all dependent actions for this module
      if (action === 'view') {
        currentActions.clear();
      } else {
        currentActions.delete(action);
      }
    }

    const updatedPermissions = { ...permissions };

    // Only keep module in state if it has at least 1 active action
    if (currentActions.size > 0) {
      updatedPermissions[moduleName] = Array.from(currentActions);
    } else {
      delete updatedPermissions[moduleName];
    }

    // Silent update: updates permissions without running Zod or triggering error subscribers!
    setValue('permissions', updatedPermissions);
  };

  // Dynamic TanStack Table Columns
  const columns = useMemo<ColumnDef<ModulePermission>[]>(() => {
    const moduleCol: ColumnDef<ModulePermission> = {
      accessorKey: 'name',
      header: 'MODULE',
      cell: ({ row }) => (
        <span className="font-semibold text-xs text-content-main">
          {row.original.name}
        </span>
      ),
    };

    const actionCols: ColumnDef<ModulePermission>[] = ACTIONS.map((action) => ({
      id: action,
      header: () => (
        <div className="text-center uppercase">{action}</div>
      ),
      cell: ({ row }) => {
        const modName = row.original.name;
        const isChecked = !!permissions[modName]?.includes(action);

        return (
          <div className="text-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) =>
                handlePermissionChange(modName, action, e.target.checked)
              }
              className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
            />
          </div>
        );
      },
    }));

    return [moduleCol, ...actionCols];
  }, [permissions]);

  return (
    <div className="bg-card border border-divider rounded-2xl shadow-xs overflow-hidden">
      {/* Header with Title and "Select all access" */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5">
        <div>
          <h2 className="text-base font-bold text-content-main tracking-tight">
            Module permissions
          </h2>
          <p className="text-xs text-content-subtle mt-0.5 font-normal">
            {modules.length} modules available · module-specific actions supported
          </p>
        </div>

        {/* Select All Access */}
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isAllSelected}
            onChange={handleSelectAllToggle}
            className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
          />
          <span className="text-xs font-semibold text-content-main">
            Select all access
          </span>
        </label>
      </div>

      {/* Dynamic TanStack DataTable using live modules from backend */}
      <div className="px-5 pb-5">
        <DataTable
          columns={columns}
          data={modules}
          emptyMessage="No modules available."
        />
      </div>

      {/* Advanced Module Actions Summary Notice */}
      <div className="bg-noticebg p-5 text-[11px] text-content-subtle leading-relaxed">
        <div className="font-bold text-content-main">
          Advanced module actions
        </div>
        <div>
          Attendance: Mark / Lock · Exams: Schedule / Enter Marks / Approve /
          Publish Results
        </div>
        <div>
          Finance: Collect / Refund / Waive / Fee Structure · Roles: Create /
          Assign / Revoke
        </div>
        <div>Reports: Export · Settings: Edit · Audit Logs: View / Export</div>
      </div>
    </div>
  );
};
