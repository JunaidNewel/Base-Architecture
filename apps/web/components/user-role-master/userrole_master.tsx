import React, { useState, useEffect } from "react";
import UserRoleMappingFilterSection from "./filter_userolemaster";
import { ColumnFiltersState, getCoreRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, PaginationState, useReactTable, VisibilityState } from "@tanstack/react-table";
import { columns, UserRoleMappingTableData } from "./userrolemastercolumn";
import { GenericTable } from "@/Utils/GenericTable";
import { Label } from "@workspace/ui/components/label";
import { Button } from "@workspace/ui/components/button";
import {
    createUserRoleMapping,
    updateUserRoleMapping,
    getAllUserRoleMappings,
    getUsersForDropdown,
    getRolesForDropdown,
    // createMultipleUserRoleMappings,
    getUserRoleMappingByUserId,
    getAllUsers,
    getUserRoleMappingDetailsById,
    // deleteUserRoleMapping
} from "@/services/api-service";
import { storage } from "@/Utils/helper";
import { toast } from "@workspace/ui/hooks/use-toast";
import { X } from "lucide-react";
import { AssignedRole, RoleDropdownOption, UserData, UserDropdownOption } from "@/Utils/Interface";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@workspace/ui/components/dialog";

export default function UserRoleMappingMaster() {
    const [originalAssignedRoles, setOriginalAssignedRoles] = useState<AssignedRole[]>([]);
    const [filterFields, setFilterFields] = useState({ user_id: "", role_id: "", is_active: "" });
    const [data, setData] = useState<UserRoleMappingTableData[]>([]);
    const [users, setUsers] = useState<UserDropdownOption[]>([]);
    const [allUsers, setAllUsers] = useState<UserData[]>([]);
    const [roles, setRoles] = useState<RoleDropdownOption[]>([]);
    const [selectedRoles, setSelectedRoles] = useState<RoleDropdownOption[]>([]);
    const [assignedRoles, setAssignedRoles] = useState<RoleDropdownOption[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSearchDisabled, setIsSearchDisabled] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [showTable, setShowTable] = useState(false);
    const [dataLoading, setDataLoading] = useState(false);
    const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 });
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [sorting, setSorting] = useState<any>([]);
    const [isModalOpen, setIsModalOpen] = useState(false); // Renamed from showAdditionalFields
    const [mappingDetails, setMappingDetails] = useState<any>({ user_id: 0, role_id: 0, is_active: 1, id: "" });
    const [formErrors, setFormErrors] = useState<any>({ user_id: "", role_id: "" });
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [additionalFields, setShowAdditionalFields] = useState(false)
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const allUserResponse = await getAllUsers();
                setAllUsers(allUserResponse.data);
            } catch (error) {
                console.error("Failed to load all users:", error);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        console.log(data)
    }, [data]);
    const loadDropdownData = async () => {
        try {
            setDataLoading(true);
            const [usersResponse, rolesResponse] = await Promise.all([
                getUsersForDropdown(),
                getRolesForDropdown()
            ]);

            // Normalize users: add `full_name` key
            const normalizedUsers = usersResponse.map(user => ({
                ...user,
                full_name:
                    `${user.first_name || ""} ${user.last_name || ""}`.trim() ||
                    user.email_id ||
                    `User ${user.user_id}`,
            }));
            setUsers(normalizedUsers);
            setRoles(rolesResponse);
        } catch (error) {
            toast({ title: 'Error', description: 'Failed to load users and roles data.', variant: 'destructive' });
        } finally {
            setDataLoading(false);
        }
    };

    useEffect(() => {
        console.log("Roles", roles)
    }, [roles])
    const handleUserChange = async (value: string) => {
        const selectedUserId = parseInt(value, 10);
        setMappingDetails((prev: any) => ({ ...prev, user_id: selectedUserId }));

        try {
            const allRoles = await getRolesForDropdown();
            const response = await getUserRoleMappingByUserId(selectedUserId);
            const roleArray = Array.isArray(response) ? response : response ? [response] : [];
            const roleIds = roleArray.map(item => item.role_id);
            const selected = allRoles.filter(role => roleIds.includes(role.id));
            setAssignedRoles(selected);
            setSelectedRoles([]);
        } catch (error) {
            console.error("Failed to load user roles:", error);
            toast({
                title: "Error",
                description: "Failed to load roles for selected user.",
                variant: "destructive",
            });
        }
    };


    const getAvailableRoles = () => {
        const assignedIds = assignedRoles.map(role => role.id ?? role.role_id); // normalize
        const selectedIds = selectedRoles.map(role => role.id);

        const excludedIds = new Set([...assignedIds, ...selectedIds]);

        return roles.filter(role => !excludedIds.has(role.id));
    };


    const handleEdit = async (id: string) => {
        // setIsLoading(true);
        setIsModalOpen(true)
        try {
            const mapping = await getUserRoleMappingDetailsById(id);
            if (!mapping) throw new Error('Mapping not found');

            if (roles.length === 0 || allUsers.length === 0) {
                await loadDropdownData();
            }

            const userMappingsResponse = await getUserRoleMappingByUserId(mapping.user_id);
            // userMappingsResponse.data should be an array of mappings with full info
            const userMappings = Array.isArray(userMappingsResponse) ? userMappingsResponse : [];

            setAssignedRoles(userMappings);
            setOriginalAssignedRoles(userMappings);
            setSelectedRoles([]);

            setMappingDetails({
                id: mapping.id?.toString() || "",
                user_id: mapping.user_id || 0,
                role_id: mapping.role_id || 0,
                is_active: mapping.is_active ?? 1,
            });

            setIsEditMode(true);
            setIsModalOpen(true); // Open the modal
            setShowFilters(false);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Error',
                description: 'Failed to fetch mapping details.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
            // setIsModalOpen(false);
        }
    };

    const handleSearch = async () => {
        setIsLoading(true);
        setIsSearchDisabled(true);

        try {
            const filters: { user_id?: number; role_id?: number } = {};
            if (filterFields.user_id) filters.user_id = Number(filterFields.user_id);
            if (filterFields.role_id) filters.role_id = Number(filterFields.role_id);

            const response = await getAllUserRoleMappings(filters);

            if (roles.length === 0 || allUsers.length === 0) {
                await loadDropdownData();
            }

            const currentRoles = roles.length ? roles : await getRolesForDropdown();
            const currentUsers = allUsers.length ? users : await getUsersForDropdown(); // This line seems redundant as `users` state is set by `loadDropdownData`
            const roleMap = new Map(currentRoles.map(role => [role.id, role.role_name]));
            const userMap = new Map(allUsers.map(user => [
                user.user_id,
                `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.email_id || `User ${user.user_id}`
            ]));

            const mappedData = response.map((detail: any) => ({
                id: detail.id.toString(),
                user_id: detail.user_id,
                user_name: userMap.get(detail.user_id) || `User ${detail.user_id}`,
                role_id: detail.role_id,
                role_name: roleMap.get(detail.role_id) || `Role ${detail.role_id}`,
                is_active: detail.is_active || 0,
                created_at: detail.created_date || "",
                updated_at: detail.modified_date || ""
            }));

            setData(mappedData);
            setShowTable(true);
        } catch (error) {
            console.error("Search failed:", error);
            setData([]);
            setShowTable(false);
            toast({ title: 'Error', description: 'Failed to fetch user role mappings.', variant: 'destructive' });
        } finally {
            setIsLoading(false);
            setIsSearchDisabled(false);
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        console.log("➡️ Submitting form with state:");
        console.log("mappingDetails:", mappingDetails);
        console.log("selectedRoles:", selectedRoles);
        console.log("assignedRoles:", assignedRoles);

        if (!mappingDetails.user_id || (selectedRoles.length === 0 && assignedRoles.length === 0)) {
            setFormErrors({
                user_id: !mappingDetails.user_id ? "Required" : "",
                role_id: (selectedRoles.length === 0 && assignedRoles.length === 0)
                    ? "At least one role required"
                    : "",
            });
            console.warn("❗ Validation failed");
            return;
        }

        setIsSubmitting(true);

        try {
            const user = storage.getUser();
            const currentUserId = user?.id || "";
            console.log("👤 Current user ID:", currentUserId);

            const originalIds = originalAssignedRoles.map(r => r.role_id);
            const currentAssignedIds = assignedRoles.map(r => r.role_id);
            const selectedIds = selectedRoles.map(r => r.id);

            console.log("📌 Original assigned role IDs:", originalIds);
            console.log("📌 Currently assigned role IDs:", currentAssignedIds);
            console.log("📌 Newly selected role IDs:", selectedIds);

            // 🔻 1. Identify removed roles
            const removedIds = originalIds.filter(id => !currentAssignedIds.includes(id));
            console.log("❌ Roles to remove:", removedIds);

            // 🔺 2. Identify new roles
            const newIds = selectedIds.filter(id =>
                !originalIds.includes(id) && !currentAssignedIds.includes(id)
            );
            console.log("✅ Roles to add:", newIds);

            const response = await getUserRoleMappingByUserId(mappingDetails.user_id);
            const currentMappings = response.data
            console.log("🔄 Current user-role mappings from DB:", currentMappings);

            // for (const mapping of currentMappings) {
            //     if (removedIds.includes(mapping.role_id)) {
            //         console.log(`🗑️ Deleting mapping ID ${mapping.id} for role ${mapping.role_id}`);
            //         await deleteUserRoleMapping(mapping.id.toString());
            //     }
            // }

            for (const roleId of newIds) {
                console.log(`➕ Creating mapping for role ${roleId}`);
                await createUserRoleMapping({
                    user_id: mappingDetails.user_id,
                    role_id: roleId,
                    is_active: mappingDetails.is_active,
                    created_by: currentUserId?.toString(),
                });
            }

            toast({
                title: "Success",
                description: isEditMode ? "User roles updated." : "Mapping created.",
            });

            // Reset state
            console.log("🔄 Resetting form state");
            setShowAdditionalFields(false);
            setIsEditMode(false);
            setSelectedRoles([]);
            setAssignedRoles([]);
            setOriginalAssignedRoles([]);
            setMappingDetails({ user_id: 0, role_id: 0, is_active: 1, id: "" });

            if (showTable) {
                console.log("🔍 Refreshing table...");
                await handleSearch();
            }
        } catch (error) {
            console.error("💥 Error during submit:", error);
            toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
            setIsModalOpen(false);
            console.log("✅ Submit flow finished");
        }
    };







    const tableProps = useReactTable({
        data,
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
            pagination,
            columnFilters,
            columnVisibility
        }
    });

    return (
        <div className="space-y-4">
            <UserRoleMappingFilterSection
                filterFields={filterFields}
                setFilterFields={setFilterFields}
                handleFilterChange={(e) => setFilterFields(prev => ({ ...prev, [e.target.name]: e.target.value }))}
                handleSearch={handleSearch}
                isLoading={isLoading}
                isSearchDisabled={isSearchDisabled}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                setShowTable={setShowTable}
                handleCreateNewMapping={() => {
                    setMappingDetails({ user_id: 0, role_id: 0, is_active: 1, id: "" });
                    setSelectedRoles([]);
                    setAssignedRoles([]);
                    setIsModalOpen(true); // Open the modal
                    setIsEditMode(false);
                    loadDropdownData();
                }}
                setShowAdditionalFields={setIsModalOpen} // Ensure this is correctly propagating
            />
            {showTable && (
                <div className="max-w-screen-xl mx-auto">
                    <GenericTable page={tableProps} />
                </div>
            )}
            {isModalOpen && (
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}> {/* Dialog component added */}
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>{isEditMode ? "Edit User Role Mapping" : "Create New User Role Mapping"}</DialogTitle>
                            <DialogDescription>
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4 py-4">
                            <div className="grid gap-4">
                                <div>
                                    <Label>Select User</Label>
                                    <Select
                                        key={`user-${mappingDetails.user_id}-${users.length}`}
                                        value={mappingDetails.user_id ? mappingDetails.user_id.toString() : ""}
                                        onValueChange={(value) => {
                                            handleUserChange(value);
                                        }}
                                        disabled={isSubmitting}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue>
                                                {
                                                    users.find(u => u.user_id.toString() === mappingDetails.user_id.toString())?.full_name ||
                                                    "Select user"
                                                }
                                            </SelectValue>
                                        </SelectTrigger>

                                        <SelectContent>
                                            {users.map((user) => (
                                                <SelectItem key={user.user_id} value={user.user_id.toString()}>
                                                    {user.full_name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {formErrors.user_id && (
                                        <p className="text-red-600 text-sm">{formErrors.user_id}</p>
                                    )}
                                </div>



                                <div>
                                    <Label>Add Role</Label>
                                    <Select
                                        key={`role-${roles.length}-${selectedRoles.length}-${assignedRoles.length}`}
                                        value={mappingDetails.role_id.toString()}
                                        onValueChange={(value) => {
                                            const selectedRoleId = parseInt(value, 10);
                                            if (
                                                !selectedRoles.some((r) => r.id === selectedRoleId) &&
                                                !assignedRoles.some((r) => r.id === selectedRoleId)
                                            ) {
                                                const role = roles.find((r) => r.id === selectedRoleId);
                                                if (role) setSelectedRoles((prev) => [...prev, role]);
                                            }
                                            setMappingDetails((prev: any) => ({ ...prev, role_id: 0 }));
                                        }}
                                        disabled={isSubmitting}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select Role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {getAvailableRoles().map((role) => (
                                                <SelectItem key={role.id} value={role.id.toString()}>
                                                    {role.role_name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {formErrors.role_id && (
                                        <p className="text-red-600 text-sm">{formErrors.role_id}</p>
                                    )}
                                </div>

                            </div>
                            {assignedRoles.length > 0 && (
                                <div>
                                    <Label>Assigned Roles</Label>
                                    <div className="flex gap-2 flex-wrap mt-2">
                                        {assignedRoles.map(role => (
                                            <span
                                                key={role.id} // mapping ID here, unique per assigned role mapping
                                                className="px-3 py-1 bg-green-100 text-green-800 rounded-full flex items-center gap-2"
                                            >
                                                {role.role_name}
                                                <X
                                                    className="w-3 h-3 cursor-pointer"
                                                    onClick={() => setAssignedRoles(prev => prev.filter(r => r.id !== role.id))}
                                                />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}


                            {selectedRoles.length > 0 && (
                                <div>
                                    <Label>Selected Roles</Label>
                                    <div className="flex gap-2 flex-wrap mt-2">
                                        {selectedRoles.map(role => (
                                            <span key={role.id} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full flex items-center gap-2">
                                                {role.role_name}
                                                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedRoles(prev => prev.filter(r => r.id !== role.id))} />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <DialogFooter>
                                <Button
                                    variant="outlineBlue"
                                    className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
                                    type="button" onClick={() => setShowAdditionalFields(false)} disabled={isSubmitting}>
                                    Cancel
                                </Button>
                                <Button
                                    variant="outlineBlue"
                                    className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
                                    type="submit" disabled={isSubmitting || mappingDetails.user_id === 0}>
                                    {isEditMode ? "Update Mapping" : "Create Mapping"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            )
            }

        </div>
    );
}