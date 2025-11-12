"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Button } from "@workspace/ui/components/button";
import { flexRender, Table as ReactTable } from "@tanstack/react-table";

type GenTableProps<T> = {
  page: ReactTable<T>;
};

export function GenericTable<T>({ page }: GenTableProps<T>) {
  const headerGroups = page.getHeaderGroups();
  const rows = page.getRowModel().rows;
  const allColumns = page.getAllColumns();
  const paginationState = page.getState().pagination;
  const showPagination = typeof page.getPageCount === "function";

  // Calculate equal column width percentage
  const columnCount = allColumns.length;
  const colWidth = `${100 / columnCount}%`;

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md overflow-x-auto mx-4">
      <Table className="w-full table-fixed">
        <TableHeader>
          {headerGroups.map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="text-sm font-semibold text-gray-700 whitespace-nowrap px-4 py-3 border-b"
                  style={{ width: colWidth }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="text-sm text-gray-800 whitespace-nowrap px-4 py-2 border-b"
                    style={{ width: colWidth }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columnCount}
                className="text-center text-sm text-gray-500 py-6"
              >
                No data found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {showPagination && (
        <div className="flex items-center justify-between px-4 mt-4 mb-2">
          <Button
            variant="outline"
            onClick={page.previousPage}
            disabled={!page.getCanPreviousPage()}
          >
            Previous
          </Button>

          <span className="text-sm text-gray-600">
            Page {paginationState.pageIndex + 1} of {page.getPageCount()}
          </span>

          <Button
            variant="outline"
            onClick={page.nextPage}
            disabled={!page.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
