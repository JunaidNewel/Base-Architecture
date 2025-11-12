"use client";

import { useState, useEffect } from "react";
import { toast } from "@workspace/ui/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";

import { GenericTable } from "@/Utils/GenericTable";
import {
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  PaginationState,
} from "@tanstack/react-table";

import { COLUMNS as logColumns } from "./log-column";

export default function LogPage() {
  const [auditData, setAuditData] = useState<any | null>(null);
  const [isFetchingAuditData, setIsFetchingAuditData] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);
  const baseUrl = process.env.NEXT_PUBLIC_API_SERVER

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  useEffect(() => {
    const handleShowLogDetails = (event: CustomEvent) => {
      setSelectedLog(event.detail);
    };

    window.addEventListener('showLogDetails', handleShowLogDetails as EventListener);
    return () => {
      window.removeEventListener('showLogDetails', handleShowLogDetails as EventListener);
    };
  }, []);

  const handleGetAuditData = async () => {
    setIsFetchingAuditData(true);
    try {
      const response = await fetch(`${baseUrl}/audit/all`, {
        method: "GET",
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setAuditData(data);
    } catch (err: any) {
      toast({ title: "Error", description: `Failed to fetch audit data: ${err.message}` });
      setAuditData(null); // Clear data on error
    } finally {
      setIsFetchingAuditData(false);
    }
  };

  useEffect(() => {
    handleGetAuditData();
  }, []);

  const auditTableProps = useReactTable({
    data: auditData || [],
    columns: logColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
  });

  return (
    <div className="">
      <div className="">
        {auditData === null ? (
          <p className="text-center text-gray-500">Loading or failed to fetch data.</p>
        ) : auditData.length === 0 ? (
          <p className="text-center text-gray-500">No audit data found.</p>
        ) : (
          <GenericTable page={auditTableProps} />
        )}
      </div>

      <Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Log Details</DialogTitle>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4 overflow-y-auto max-h-[calc(80vh-100px)] pr-4">
              {Object.entries(selectedLog).map(([key, value]) => (
                <div key={key} className="grid grid-cols-3 gap-4">
                  <div className="font-medium">{key}:</div>
                  <div className="col-span-2 break-words whitespace-pre-wrap">
                    {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
