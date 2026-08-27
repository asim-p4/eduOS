import React from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  Table as ReactTable,
} from '@tanstack/react-table';

interface DataTableProps<TData> {
  table?: ReactTable<TData>;
  columns?: ColumnDef<TData, any>[];
  data?: TData[];
  emptyMessage?: string;
}

export function DataTable<TData>({
  table: externalTable,
  columns = [],
  data = [],
  emptyMessage = 'No results found.',
}: DataTableProps<TData>) {
  const internalTable = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const table = externalTable || internalTable;

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-separate border-spacing-0">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              key={headerGroup.id}
              className="text-[11px] font-semibold text-content-muted uppercase tracking-wider"
            >
              {headerGroup.headers.map((header, index) => (
                <th
                  key={header.id}
                  className={`py-3 px-4 bg-app font-semibold ${
                    index === 0 ? 'rounded-l-xl' : ''
                  } ${
                    index === headerGroup.headers.length - 1
                      ? 'rounded-r-xl text-right'
                      : 'text-left'
                  }`}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row, index) => {
              const rowBg = index % 2 === 1 ? 'bg-app' : 'bg-transparent';
              return (
                <tr key={row.id} className="group">
                  {row.getVisibleCells().map((cell, cellIndex) => (
                    <td
                      key={cell.id}
                      className={`py-4 px-4 ${rowBg} ${
                        cellIndex === 0 ? 'rounded-l-xl' : ''
                      } ${
                        cellIndex === row.getVisibleCells().length - 1
                          ? 'rounded-r-xl'
                          : ''
                      }`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={table.getVisibleLeafColumns().length || 1}
                className="py-12 text-center text-sm text-content-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
