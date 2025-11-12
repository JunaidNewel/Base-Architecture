"use client";
import React, { useEffect } from "react";
import { DataTable } from "@workspace/ui/components/data-table";

interface TableModalProps {
  title: string;
  size?: "sm" | "md" | "lg";
  onClose: () => void;
  columns: any[]; 
  data?: any[];
}

const TableModal: React.FC<TableModalProps> = ({
  title,
  size = "md",
  onClose,
  columns,
  data = [],
}) => {
  const sizeClass =
    size === "sm" ? "w-1/3" : size === "lg" ? "w-4/5" : "w-2/3";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50"
      style={{ marginTop: "0px" }}
    >
      <div
        className={`bg-white rounded-lg p-6 ${sizeClass} max-h-[90vh] overflow-y-auto relative`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <hr className="mb-4 border-gray-300" />

        {/* Table */}
        <DataTable variant="compact" columns={columns} data={data} pageSize={5} />
      </div>
    </div>
  );
};

export default TableModal;
