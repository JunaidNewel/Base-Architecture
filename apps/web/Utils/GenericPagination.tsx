"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@workspace/ui/components/pagination";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Table as ReactTable } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";

type GenericPaginationProps<T> = {
  page: ReactTable<T>;
};

export function GenericPagination<T>({ page }: GenericPaginationProps<T>) {
  return (
    <Pagination className="pt-4 justify-end">
      <PaginationContent className="flex gap-2">
        <PaginationItem>
          <Button
            variant="outline"
            size="sm"
            onClick={() => page.setPageIndex(0)}
            disabled={!page.getCanPreviousPage()}
          >
            <ChevronFirst className="h-4 w-4" />
          </Button>
        </PaginationItem>
        <PaginationItem>
          <Button
            variant="outline"
            size="sm"
            onClick={() => page.previousPage()}
            disabled={!page.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </PaginationItem>
        <PaginationItem>
          <div className="text-sm flex items-center px-2">
            Page {page.getState().pagination.pageIndex + 1} of{" "}
            {page.getPageCount()}
          </div>
        </PaginationItem>
        <PaginationItem>
          <Button
            variant="outline"
            size="sm"
            onClick={() => page.nextPage()}
            disabled={!page.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </PaginationItem>
        <PaginationItem>
          <Button
            variant="outline"
            size="sm"
            onClick={() => page.setPageIndex(page.getPageCount() - 1)}
            disabled={!page.getCanNextPage()}
          >
            <ChevronLast className="h-4 w-4" />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
