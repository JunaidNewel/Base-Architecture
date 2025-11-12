import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";
import { Edit } from "lucide-react";


export interface RoleTableData {
  id: string;
  role_name: string;
  role_desc: string;
  created_at: string;
  updated_at: string;
}

export const columns = (handleEdit: (id: string) => void): ColumnDef<RoleTableData>[] => [
  {
    header: "Actions",
    accessorKey: "actions",
    cell: ({ row }) => (
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleEdit(row.original.id)}
        className="text-blue-600 border-blue-600 hover:bg-blue-50"
      >
        <Edit className="h-4 w-4" />
      </Button>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    header: "Role Name",
    accessorKey: "role_name",
    cell: ({ row }) => (
      <div className="text-sm font-medium">
        {row.getValue("role_name") || "-"}
      </div>
    ),
  },
  {
    header: "Role Description",
    accessorKey: "role_desc",
    cell: ({ row }) => (
      <div className="text-sm">
        {row.getValue("role_desc") || "-"}
      </div>
    ),
    filterFn: (row, columnId, filterValue) => {
      return row.getValue(columnId)?.toString().toLowerCase().includes(filterValue.toLowerCase()) || false;
    },
    enableHiding: false,
  },

];