import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';
import { RoleItem } from '../types/roles';

export const rolesColumns: ColumnDef<RoleItem>[] = [
  // 1. Role Name & Description
  {
    accessorKey: 'name',
    header: 'ROLE',
    cell: ({ row }) => (
      <div>
        <div className="font-semibold text-sm text-content-main leading-tight">
          {row.original.name}
        </div>
        <div className="text-xs text-content-subtle mt-0.5 leading-tight">
          {row.original.description}
        </div>
      </div>
    ),
  },

  // 2. Type Badge (Exact match filter)
  {
    accessorKey: 'type',
    header: 'TYPE',
    filterFn: 'equals',
    cell: ({ getValue }) => {
      const type = getValue<string>();
      return (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            type === 'System'
              ? 'bg-badge-system-bg text-badge-system-text'
              : 'bg-badge-custom-bg text-badge-custom-text'
          }`}
        >
          {type}
        </span>
      );
    },
  },

  // 3. Users Count
  {
    accessorKey: 'usersCount',
    header: 'USERS',
    cell: ({ getValue }) => (
      <span className="text-sm text-content-body font-medium">
        {getValue<number>()}
      </span>
    ),
  },

  // 4. Modules Fraction
  {
    accessorKey: 'modulesEnabled',
    header: 'MODULES',
    cell: ({ row }) => (
      <span className="text-sm text-content-body font-medium">
        {row.original.modulesEnabled} / {row.original.totalModules}
      </span>
    ),
  },

  // 5. Dashboard
  {
    accessorKey: 'dashboard',
    header: 'DASHBOARD',
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-content-main">
        {getValue<string>()}
      </span>
    ),
  },

  // 6. Status Dot + Label (Exact match filter so "Active" won't match "Inactive")
  {
    accessorKey: 'status',
    header: 'STATUS',
    filterFn: 'equals',
    cell: ({ getValue }) => {
      const status = getValue<string>();
      const isActive = status === 'Active';
      return (
        <div className="flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isActive ? 'bg-status-active' : 'bg-status-inactive'
            }`}
          />
          <span
            className={`text-xs font-medium ${
              isActive ? 'text-content-body' : 'text-status-inactive'
            }`}
          >
            {status}
          </span>
        </div>
      );
    },
  },

  // 7. Last Updated
  {
    accessorKey: 'lastUpdated',
    header: 'LAST UPDATED',
    cell: ({ getValue }) => (
      <span className="text-xs text-content-subtle font-normal">
        {getValue<string>()}
      </span>
    ),
  },

  // 8. Actions
  {
    id: 'actions',
    header: () => <div className="text-right">ACTIONS</div>,
    cell: ({ row }) => {
      const role = row.original;
      return (
        <div className="text-right">
          {role.isLocked ? (
            <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-btn-locked text-btn-locked-text rounded-lg">
              Locked
            </span>
          ) : (
            <button
              type="button"
              className="p-1.5 text-content-subtle hover:text-content-body hover:bg-hoverbg rounded-lg transition-colors outline-none focus:outline-none border-0"
              title="Role actions"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          )}
        </div>
      );
    },
  },
];
