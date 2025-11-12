'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  SortingState,
  PaginationState,
  ColumnFiltersState,
  RowSelectionState,
} from '@tanstack/react-table';

interface DataTableProps<TData, TValue, TMeta = {}> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  title?: string;
  loading?: boolean;
  pageSize?: number;
  showPagination?: boolean;
  showSearch?: boolean;
  emptyMessage?: string;
  className?: string;
  variant?: 'default' | 'compact' | 'bordered';
  enableRowSelection?: boolean;
  onRowSelectChange?: (selectedRows: TData[]) => void;
}

export function DataTable<TData, TValue, TMeta = {}>({
  columns,
  data,
  title,
  loading = false,
  pageSize = 10,
  showPagination = true,
  showSearch = true,
  emptyMessage = "No data available",
  className = "",
  variant = 'default',
  enableRowSelection = false,
  onRowSelectChange,
}: DataTableProps<TData, TValue, TMeta>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const modifiedColumns = useMemo(() => {
    if (!enableRowSelection) return columns;
    return [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      ...columns,
    ];
  }, [columns, enableRowSelection]);

  const table = useReactTable({
    data,
    columns: modifiedColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    enableRowSelection,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      pagination,
      ...(enableRowSelection && { rowSelection }),
    },
  });

  useEffect(() => {
    if (enableRowSelection && onRowSelectChange) {
      const selected = table.getFilteredSelectedRowModel().rows.map(r => r.original);
      onRowSelectChange(selected);
    }
  }, [rowSelection]);

  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="rounded-full bg-gray-100 p-3 mb-4">
        <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-sm font-medium text-gray-900 mb-1">No data found</h3>
      <p className="text-sm text-gray-500">{emptyMessage}</p>
    </div>
  );

  const pageNumbers: number[] = [];
  const totalPages = table.getPageCount();
  const currentPage = table.getState().pagination.pageIndex + 1;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);
  if (endPage - startPage < 4 && totalPages >= 5) {
    if (startPage === 1) endPage = Math.min(5, totalPages);
    else if (endPage === totalPages) startPage = Math.max(1, totalPages - 4);
  }
  for (let i = startPage; i <= endPage; i++) pageNumbers.push(i);

  const getVariantStyles = () => {
    const baseTextClamp = 'whitespace-normal break-words overflow-hidden max-h-[3rem]'; // 2 lines
    switch (variant) {
      case 'compact':
        return {
          container: 'rounded-lg border border-gray-200 shadow-sm',
          header: 'bg-gray-50 border-b border-gray-200',
          headerCell: `px-3 py-2 text-xs font-semibold text-gray-700 uppercase tracking-wider text-left ${baseTextClamp}`,
          row: 'hover:bg-gray-50 transition-colors duration-150',
          cell: `px-3 py-3 text-sm text-gray-900 ${baseTextClamp}`,
        };
      case 'bordered':
        return {
          container: 'rounded-lg border-2 border-gray-300 shadow-lg',
          header: 'bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-300',
          headerCell: `px-6 py-4 text-sm font-bold text-gray-800 tracking-wide border-r border-gray-300 last:border-r-0 text-left ${baseTextClamp}`,
          row: 'hover:bg-indigo-50 transition-all duration-200 border-b border-gray-200',
          cell: `px-6 py-3 text-sm text-gray-800 border-r border-gray-200 last:border-r-0 ${baseTextClamp}`,
        };
      default:
        return {
          container: 'rounded-xl border border-gray-200 shadow-sm bg-white overflow-hidden',
          header: 'bg-gradient-to-r from-gray-50 to-white border-b border-gray-200',
          headerCell: `px-6 py-4 text-left text-sm font-semibold text-gray-800 tracking-wide ${baseTextClamp}`,
          row: 'hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-200',
          cell: `px-6 py-3 text-sm text-gray-700 ${baseTextClamp}`,
        };
    }
  };
  const styles = getVariantStyles();

  return (
    <div className={`space-y-6 ${className}`}>
      {title && (
        <div className="flex items-center">
          <div className="h-8 w-1 rounded-full" />
          <h6 className="section-title section-banner-primary">{title}</h6>
        </div>
      )}

      <div className={styles.container}>
        <div className="overflow-x-auto">
          {/* 👇 Added table-auto and min-w-max for auto column width */}
          <table className="w-full table-auto min-w-max divide-y divide-gray-200">
            <thead className={styles.header}>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className={`${styles.headerCell} ${(header.column.columnDef.meta as any)?.className || ''}`}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={columns.length + (enableRowSelection ? 1 : 0)} className="text-center py-8">
                    <span className="loader" />
                  </td>
                </tr>
              ) : table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (enableRowSelection ? 1 : 0)} className="text-center">
                    <EmptyState />
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map(row => (
                  <tr key={row.id} className={`${styles.row} ${row.getIsSelected() ? 'bg-indigo-50' : ''}`}>
                    {row.getVisibleCells().map(cell => (
                      <td
                        key={cell.id}
                        className={`${styles.cell} ${(cell.column.columnDef.meta as any)?.className || ''}`}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showPagination && !loading && table.getRowModel().rows.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-2 gap-4">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{pagination.pageIndex * pagination.pageSize + 1}</span> to{' '}
                <span className="font-medium">{Math.min((pagination.pageIndex + 1) * pagination.pageSize, data.length)}</span> of{' '}
                <span className="font-medium">{data.length}</span> results
              </div>
              <select
                value={pagination.pageSize}
                onChange={e => table.setPageSize(Number(e.target.value))}
                className="text-sm border border-gray-300 rounded-md px-2 py-1"
              >
                {[5, 10, 20, 50, 100].map(size => (
                  <option key={size} value={size}>Show {size}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-1">
              <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()} className="px-2 py-1.5 text-sm border rounded disabled:opacity-50">⟨⟨</button>
              <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="px-2 py-1.5 text-sm border rounded disabled:opacity-50">⟨</button>
              {startPage > 1 && <> <button onClick={() => table.setPageIndex(0)} className="px-2 py-1.5 text-sm border rounded">1</button> {startPage > 2 && <span className="px-2">...</span>}</>}
              {pageNumbers.map(pageNum => (
                <button
                  key={pageNum}
                  onClick={() => table.setPageIndex(pageNum - 1)}
                  className={`px-2 py-1.5 text-sm border rounded ${currentPage === pageNum ? 'bg-indigo-600 text-white' : ''}`}
                >
                  {pageNum}
                </button>
              ))}
              {endPage < totalPages && <>
                {endPage < totalPages - 1 && <span className="px-2">...</span>}
                <button onClick={() => table.setPageIndex(totalPages - 1)} className="px-2 py-1.5 text-sm border rounded">{totalPages}</button>
              </>
              }
              <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="px-2 py-1.5 text-sm border rounded disabled:opacity-50">⟩</button>
              <button onClick={() => table.setPageIndex(totalPages - 1)} disabled={!table.getCanNextPage()} className="px-2 py-1.5 text-sm border rounded disabled:opacity-50">⟩⟩</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
