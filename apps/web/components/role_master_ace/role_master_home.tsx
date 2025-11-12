import React, { useState } from "react";
import RolmasterFilterSection from "./Filter_rolemaster";
import {
    ColumnFiltersState,
    getCoreRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    PaginationState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table";
import { columns, RoleTableData } from "./rolemasterColumns";
import { GenericTable } from "@/Utils/GenericTable";
import {
    createRole,
    updateRole,
    getRoleDetails,
    getRoleById,
} from "@/services/api-service";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@workspace/ui/components/dialog";
import RoleMasterForm from "./RoleMasterForm";
import { RoleDetails } from "@/Utils/Interface";
import { getUserFromToken } from "@/Utils/helper";

export default function RoleMaster() {
    const [filterFields, setFilterFields] = useState({ role_name: "", role_desc: "" });
    const [data, setData] = useState<RoleTableData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSearchDisabled, setIsSearchDisabled] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [showTable, setShowTable] = useState(false);
    const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 });
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [sorting, setSorting] = useState<any>([]);
    const [showFormDialog, setShowFormDialog] = useState(false);
    const [roleDetails, setRoleDetails] = useState<any>({ role_name: "", role_desc: "", id: "" });
    const [formErrors, setFormErrors] = useState<any>({ role_name: "", role_desc: "" });
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleEdit = async (id: string) => {
        try {
            setIsLoading(true);
            const role = await getRoleById(id);

            setRoleDetails({
                id: role.id.toString(),
                role_name: role.role_name || "",
                role_desc: role.role_desc || "",
            });
            setIsEditMode(true);
            setShowFormDialog(true);
            setShowFilters(false);
            setShowTable(false);
        } catch (error) {
            console.error("Error fetching role for edit:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilterFields((prev) => ({ ...prev, [name]: value }));
    };

    const handleSearch = async () => {
        const hasFilters = filterFields.role_name.trim() || filterFields.role_desc.trim();
        if (!hasFilters) {
            console.log("No search criteria provided");
            return;
        }
        setIsLoading(true);
        setIsSearchDisabled(true);
        try {
            const response = (await getRoleDetails(filterFields)) as RoleDetails[];
            const mappedData: RoleTableData[] = response.map((detail: any) => ({
                id: detail.id.toString(),
                role_name: detail.role_name || "",
                role_desc: detail.role_desc || "",
                created_at: detail.created_at || "",
                updated_at: detail.updated_at || "",
            }));
            setData(mappedData);
            setShowTable(true);
        } catch (error) {
            console.error("Error fetching role details:", error);
            setData([]);
            setShowTable(false);
        } finally {
            setIsLoading(false);
            setIsSearchDisabled(false);
        }
    };

    const tableProps = useReactTable({
        data: data,
        columns: columns(handleEdit),
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        enableSortingRemoval: false,
        state: {
            sorting,
            pagination: {
                pageIndex: pagination.pageIndex,
                pageSize: 5,
            },
            columnFilters,
            columnVisibility,
        },
    });

    const handleCreateNewRole = () => {
        setRoleDetails({ role_name: "", role_desc: "", id: "" });
        setIsEditMode(false);
        setShowFormDialog(true);
        setFormErrors({ role_name: "", role_desc: "" });
        setShowTable(false);
        setShowFilters(false);
    };

    const validateForm = () => {
        const errors: any = {};

        if (!roleDetails.role_name.trim()) {
            errors.role_name = "Role name is required";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }
        setIsSubmitting(true);

        try {
            const user = getUserFromToken(); // ✅ decode user from JWT
            const userId = user?.id || ""; // JWT usually stores `sub` as user id

            const payload = {
                role_name: roleDetails.role_name.trim(),
                role_desc: roleDetails.role_desc.trim(),
                created_by: isEditMode ? undefined : userId,
                modified_by: userId,
            };

            if (isEditMode && roleDetails.id) {
                await updateRole(roleDetails.id, payload);
            } else {
                await createRole(payload);
            }

            setRoleDetails({ role_name: "", role_desc: "", id: "" });
            setShowFormDialog(false);
            setIsEditMode(false);
            setFormErrors({ role_name: "", role_desc: "" });

            if (showTable) {
                await handleSearch();
            }
        } catch (error) {
            console.error("API error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        setRoleDetails({ role_name: "", role_desc: "", id: "" });
        setShowFormDialog(false);
        setIsEditMode(false);
        setFormErrors({ role_name: "", role_desc: "" });
    };

    return (
        <div className="space-y-4">
            <RolmasterFilterSection
                filterFields={filterFields}
                setFilterFields={setFilterFields}
                handleFilterChange={handleFilterChange}
                handleSearch={handleSearch}
                isLoading={isLoading}
                isSearchDisabled={isSearchDisabled}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                setShowTable={setShowTable}
                handleCreateNewRole={handleCreateNewRole}
                setShowAdditionalFields={setShowFormDialog}
            />

            {showTable && data.length > 0 && (
                <div className="max-w-screen-xl mx-auto overflow-x-auto rounded-2xl shadow-md">
                    <GenericTable page={tableProps} />
                </div>
            )}

            <Dialog open={showFormDialog} onOpenChange={setShowFormDialog}>
                <DialogTrigger asChild></DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>{isEditMode ? "Edit Role" : "Create New Role"}</DialogTitle>
                    </DialogHeader>
                    <RoleMasterForm
                        roleDetails={roleDetails}
                        setRoleDetails={setRoleDetails}
                        formErrors={formErrors}
                        isEditMode={isEditMode}
                        isSubmitting={isSubmitting}
                        onSubmit={handleSubmit}
                        onCancel={handleCancel}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
