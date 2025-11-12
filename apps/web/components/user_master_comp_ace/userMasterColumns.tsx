
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";
import React from 'react';
import { UserData } from "@/Utils/Interface";
import { Edit } from "lucide-react";

export const columns = (handleEdit: (userData: UserData) => void): ColumnDef<UserData>[] => [

    {
        header: "Action",
        accessorKey: "action",
        cell: ({ row }) => (
            <Button
                variant="outline"
                className="h-8 px-3 text-blue-600 border-blue-600 hover:bg-blue-50"
                size="sm"
                onClick={() => handleEdit(row.original)}
            >
                <Edit className="h-4 w-4" />
            </Button>
        ),
    },
    {
        header: "User Code",
        accessorKey: "user_code",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("user_code") || "-"}
            </div>
        ),
    },
    {
        header: "First Name",
        accessorKey: "first_name",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("first_name") || "-"}
            </div>
        ),
    },
    {
        header: "Last Name",
        accessorKey: "last_name",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("last_name") || "-"}
            </div>
        ),
    },
    {
        header: "Email",
        accessorKey: "email_id",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("email_id") || "-"}
            </div>
        ),
    },
    {
        header: "Title",
        accessorKey: "title",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("title") || "-"}
            </div>
        ),
    },
    {
        header: "Department",
        accessorKey: "department",
        cell: ({ row }) => (
            <div className="text-sm">
                {row.getValue("department") || "-"}
            </div>
        ),
    },

];