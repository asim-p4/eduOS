import React, { useMemo } from 'react';
import { UseFormSetValue, Control, useWatch } from 'react-hook-form';
import { ColumnDef } from '@tanstack/react-table';
import {
  AddRoleFormValues,
  ModulePermission,
  PermissionAction,
} from '../types/roles';
import { INITIAL_MODULES_PERMISSIONS } from '../data/modules.mock';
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
  // Live reactive watch of permissions using useWatch
  const permissions = useWatch({
    control,
    name: 'permissions',
    defaultValue: {},
  }) || {};

  // Check if all actions across all modules are selected
  const isAllSelected = INITIAL_MODULES_PERMISSIONS.every((mod) =>
    ACTIONS.every((act) => permissions[mod.id]?.[act] === true)
  );

  const handleSelectAllToggle = () => {
    const nextState = !isAllSelected;
    const updatedPermissions: Record<
      string,
      Record<PermissionAction, boolean>
    > = {};

    INITIAL_MODULES_PERMISSIONS.forEach((mod) => {
      updatedPermissions[mod.id] = {
        view: nextState,
        create: nextState,
        edit: nextState,
        delete: nextState,
        manage: nextState,
      };
    });

    setValue('permissions', updatedPermissions, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handlePermissionChange = (
    moduleId: string,
    action: PermissionAction,
    checked: boolean
  ) => {
    const currentModulePerms = permissions[moduleId] || {
      view: false,
      create: false,
      edit: false,
      delete: false,
      manage: false,
    };

    const updatedModule = {
      ...currentModulePerms,
      [action]: checked,
    };

    // 1. If any action (create, edit, delete, manage) is enabled, auto-include view
    if (checked && action !== 'view') {
      updatedModule.view = true;
    }

    // 2. If view is unchecked, disable all dependent actions as well
    if (!checked && action === 'view') {
      updatedModule.create = false;
      updatedModule.edit = false;
      updatedModule.delete = false;
      updatedModule.manage = false;
    }

    // Update entire permissions object so parent form instantly recalculates stats
    setValue(
      'permissions',
      {
        ...permissions,
        [moduleId]: updatedModule,
      },
      {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      }
    );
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
        const modId = row.original.id;
        const isChecked = !!permissions[modId]?.[action];

        return (
          <div className="text-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) =>
                handlePermissionChange(modId, action, e.target.checked)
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
            18 modules shown · module-specific actions supported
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

      {/* Dynamic TanStack DataTable */}
      <div className="px-5 pb-5">
        <DataTable
          columns={columns}
          data={INITIAL_MODULES_PERMISSIONS}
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
