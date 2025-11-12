"use client";

import { useEffect, useMemo, useState } from "react";
import {
    fetchAllMenus,
    getRoleMenuMappingForRole,
    getRolesForDropdown,
    updateRoleMenuMapping,
} from "@/services/api-service";
import { MenuDto, RoleDropdownOption } from "@/Utils/Interface";
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    ColumnDef,
} from "@tanstack/react-table";
import { GenericTable } from "@/Utils/GenericTable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";

export default function RoleMenuMapping() {
    const [menus, setMenus] = useState<MenuDto[]>([]);
    const [roles, setRoles] = useState<RoleDropdownOption[]>([]);
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
    const [roleAccess, setRoleAccess] = useState<Set<number>>(new Set());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [rolesRes, menusRes] = await Promise.all([
                    getRolesForDropdown(),
                    fetchAllMenus(),
                ]);
                setRoles(rolesRes);
                setMenus(menusRes);
                if (rolesRes.length > 0) setSelectedRoleId(rolesRes[0].id);
            } catch (err) {
                console.error("Error fetching roles or menus", err);
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    useEffect(() => {
        if (selectedRoleId !== null) {
            const loadRoleMapping = async () => {
                try {
                    const mappedMenuIds = await getRoleMenuMappingForRole(selectedRoleId);
                    setRoleAccess(new Set(mappedMenuIds));
                } catch (err) {
                    console.error(`Error loading mapping for role ${selectedRoleId}`, err);
                    setRoleAccess(new Set());
                }
            };
            loadRoleMapping();
        }
    }, [selectedRoleId]);

    const handleToggle = (menuId: number) => {
        setRoleAccess((prev) => {
            const updated = new Set(prev);
            if (updated.has(menuId)) {
                updated.delete(menuId);
            } else {
                updated.add(menuId);
            }
            return updated;
        });
    };

    const handleSave = async () => {
        if (selectedRoleId !== null) {
            try {
                await updateRoleMenuMapping(selectedRoleId, Array.from(roleAccess));
                alert("Mapping saved successfully!");
            } catch (err) {
                console.error("Error saving role-menu mapping", err);
                alert("Failed to save mapping.");
            }
        }
    };

    const columns: ColumnDef<MenuDto>[] = useMemo(
        () => [
            {
                accessorKey: "title",
                header: "Menu Name",
                cell: (info) => <span>{info.getValue() as string}</span>,
            },
            {
                id: "access",
                header: "Access",
                cell: ({ row }) => {
                    const menuId = row.original.id!;
                    return (
                        <Switch
                            checked={roleAccess.has(menuId)}
                            onCheckedChange={() => handleToggle(menuId)}
                        />
                    );
                },
            },
        ],
        [roleAccess]
    );

    const table = useReactTable({
        data: menus,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        initialState: {
            pagination: {
                pageSize: 5,
            },
        },
    });

    if (loading) return <div className="p-4">Loading...</div>;

    return (
      <div className="p-4 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Role to Menu Mapping</h1>

        {/* Role Dropdown */}
        <div className="w-64">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Select Role:
          </label>
          <Select
            value={selectedRoleId?.toString() ?? ""}
            onValueChange={(value) => setSelectedRoleId(Number(value))}
          >
            <SelectTrigger selectedValue={selectedRoleId}>
              <SelectValue placeholder="Choose a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.map((role) => (
                <SelectItem key={role.id} value={role.id.toString()}>
                  {role.role_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Paginated Menu Table */}
        <div className="w-full space-y-4">
          <GenericTable page={table} />
        </div>

        {/* Save Button */}
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleSave}
        >
          Save Changes
        </button>
      </div>
    );
}

// Toggle Switch Component
type SwitchProps = {
    checked: boolean;
    onCheckedChange: () => void;
};

function Switch({ checked, onCheckedChange }: SwitchProps) {
    return (
        <button
            onClick={onCheckedChange}
            className={`relative w-10 h-5 transition-colors duration-200 rounded-full ${checked ? "bg-green-500" : "bg-gray-300"
                }`}
        >
            <span
                className={`absolute left-0 top-0 h-5 w-5 bg-white rounded-full shadow transition-transform duration-200 transform ${checked ? "translate-x-5" : ""
                    }`}
            />
        </button>
    );
}
