import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  ColumnFiltersState,
} from '@tanstack/react-table';
import { RoleItem, RoleTypeFilter, RoleStatusFilter } from '../types/roles';
import { rolesColumns } from './roles.columns';
import { RolesTableFilter } from './RolesTableFilter';
import { DataTable } from './DataTable';
import { RolesPagination } from './RolesPagination';

interface RolesTableCardProps {
  roles: RoleItem[];
  globalFilter: string;
  isLoading?: boolean;
}

export const RolesTableCard: React.FC<RolesTableCardProps> = ({
  roles,
  globalFilter,
  isLoading = false,
}) => {
  // console.log(roles);
  
  // TanStack Column & Status Filters
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [typeFilter, setTypeFilter] = useState<RoleTypeFilter>('all');
  const [statusFilter, setStatusFilter] = useState<RoleStatusFilter>('all');

  // TanStack Table Instance with Live Server Data
  const table = useReactTable({
    data: roles,
    columns: rolesColumns,
    state: {
      globalFilter,
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 8,
      },
    },
  });

  // Dynamic Statistics
  const totalCount = table.getPreFilteredRowModel().rows.length;
  const activeCount = useMemo(
    () =>
      table
        .getPreFilteredRowModel()
        .rows.filter((r) => r.original.status === 'Active').length,
    [table]
  );
  const inactiveCount = totalCount - activeCount;

  // Filter Handlers with Exact Match
  const handleTypeFilterChange = (type: RoleTypeFilter) => {
    setTypeFilter(type);
    if (type === 'all') {
      table.getColumn('type')?.setFilterValue(undefined);
    } else {
      const matchVal = type === 'system' ? 'System' : 'Custom';
      table.getColumn('type')?.setFilterValue(matchVal);
    }
  };

  const handleStatusFilterToggle = () => {
    const nextStatus = statusFilter === 'active' ? 'all' : 'active';
    setStatusFilter(nextStatus);
    table
      .getColumn('status')
      ?.setFilterValue(nextStatus === 'active' ? 'Active' : undefined);
  };

  return (
    <div className="bg-card border border-secondary rounded-2xl mt-5 p-5 space-y-4 shadow-xs">
      {/* 1. Table Filters & Heading */}
      <RolesTableFilter
        totalCount={totalCount}
        activeCount={activeCount}
        inactiveCount={inactiveCount}
        typeFilter={typeFilter}
        statusFilter={statusFilter}
        onTypeFilterChange={handleTypeFilterChange}
        onStatusFilterToggle={handleStatusFilterToggle}
      />

      {/* 2. Direct DataTable - with loading state */}
      {isLoading ? (
        <div className="py-12 text-center text-sm font-medium text-content-subtle">
          Loading roles from server...
        </div>
      ) : (
        <DataTable
          table={table}
          emptyMessage="No roles found matching your search or filters."
        />
      )}

      {/* 3. Pagination Footer - Powered by TanStack */}
      {!isLoading && (
        <RolesPagination
          currentCount={table.getRowModel().rows.length}
          totalCount={table.getFilteredRowModel().rows.length}
          canPreviousPage={table.getCanPreviousPage()}
          canNextPage={table.getCanNextPage()}
          onPreviousPage={() => table.previousPage()}
          onNextPage={() => table.nextPage()}
        />
      )}
    </div>
  );
};
