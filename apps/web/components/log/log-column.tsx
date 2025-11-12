import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";
import { Eye } from "lucide-react";

export const COLUMNS: ColumnDef<any>[] = [
    { 
        header: "ID", 
        accessorKey: "id", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[100px]">{row.getValue("id") || "-"}</div>),
        size: 100
    },
    { 
        header: "Type", 
        accessorKey: "event_type", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[120px]">{row.getValue("event_type") || "-"}</div>),
        size: 120
    },
    { 
        header: "Table Name", 
        accessorKey: "table_name", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[150px]">{row.getValue("table_name") ?? "-"}</div>),
        size: 150
    },
    { 
        header: "Record Id", 
        accessorKey: "record_id", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[120px]">{row.getValue("record_id") ?? "-"}</div>),
        size: 120
    },
    { 
        header: "User Name", 
        accessorKey: "user_name", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[150px]">{row.getValue("user_name") ?? "-"}</div>),
        size: 150
    },
    { 
        header: "Req Body", 
        accessorKey: "data_desc", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[200px]">{row.getValue("data_desc") ?? "-"}</div>),
        size: 200
    },
    { 
        header: "Remarks", 
        accessorKey: "remarks", 
        cell: ({ row }) => (<div className="text-sm truncate max-w-[150px]">{row.getValue("remarks") ?? "-"}</div>),
        size: 150
    },
    // { 
    //     header: "Source", 
    //     accessorKey: "source", 
    //     cell: ({ row }) => (<div className="text-sm truncate max-w-[100px]">{row.getValue("source") ?? "-"}</div>),
    //     size: 100
    // },
    {
        id: "actions",
        header: "View",
        cell: ({ row }) => {
            return (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        // This will be handled in the parent component
                        const event = new CustomEvent('showLogDetails', { 
                            detail: row.original 
                        });
                        window.dispatchEvent(event);
                    }}
                >
                    <Eye className="h-4 w-4" />
                </Button>
            );
        },
        size: 80
    }
];