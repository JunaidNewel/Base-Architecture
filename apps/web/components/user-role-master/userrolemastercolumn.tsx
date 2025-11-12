import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";
import { Edit } from "lucide-react";

export interface UserRoleMappingTableData {
    id: string;
    user_id: number;
    user_name: string;
    role_id: number;
    role_name: string;
    is_active: number;
    created_at: string;
    updated_at: string;
}

export const columns = (handleEdit: (id: string) => void): ColumnDef<UserRoleMappingTableData>[] => [
    {
        header: "Actions",
        accessorKey: "actions",
        cell: ({ row }) => (
            <Button
                variant="outline"
                size="sm"
                onClick={() => handleEdit(row.original.id)}
                className="text-blue-600 border-blue-600 hover:bg-blue-50">
                <Edit className="h-4 w-4" />
            </Button>
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        header: "User Name",
        accessorKey: "user_name",
        cell: ({ row }) => (
            <div className="text-sm font-medium">
                {row.getValue("user_name") || "-"}
            </div>
        ),
    },
    {
        header: "Role Name",
        accessorKey: "role_name",
        cell: ({ row }) => (
            <div className="text-sm font-medium">
                {row.getValue("role_name") || "-"}
            </div>
        ),
        filterFn: (row, columnId, filterValue) => {
            return row.getValue(columnId)?.toString().toLowerCase().includes(filterValue.toLowerCase()) || false;
        },
        enableHiding: false,
    },

];