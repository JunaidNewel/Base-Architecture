// filter_userolemaster.tsx
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { getAllUsers, getRolesForDropdown } from "@/services/api-service";
import { UserData, RoleDropdownOption } from "@/Utils/Interface";
import { OutlinedTextField } from "@workspace/ui/components/outlinedInputField";

const today = new Date().toISOString().split("T")[0];

interface FpiFilterSectionProps {
    filterFields: any;
    setFilterFields: (fields: any) => void;
    handleFilterChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => void;
    handleSearch: () => void;
    isLoading: boolean;
    isSearchDisabled: boolean;
    showFilters: boolean;
    setShowFilters: React.Dispatch<React.SetStateAction<boolean>>;
    setShowTable: React.Dispatch<React.SetStateAction<boolean>>;
    handleCreateNewMapping: () => void;
    setShowAdditionalFields: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function UserRolmasterFilterSection({
    filterFields,
    setFilterFields,
    handleFilterChange,
    handleSearch,
    isLoading,
    isSearchDisabled,
    showFilters,
    setShowFilters,
    setShowTable,
    handleCreateNewMapping,
    setShowAdditionalFields
}: FpiFilterSectionProps) {
    const [userSuggestions, setUserSuggestions] = useState<UserData[]>([]);
    const [roleSuggestions, setRoleSuggestions] = useState<RoleDropdownOption[]>([]);
    const [users, setUsers] = useState<UserData[]>([]);
    const [roles, setRoles] = useState<RoleDropdownOption[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersResponse, rolesResponse] = await Promise.all([
                    getAllUsers(),
                    getRolesForDropdown()
                ]);
                setUsers(usersResponse.data || []);
                setRoles(rolesResponse || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const clearFilters = () => {
        setFilterFields({
            user_name: "",
            role_name: "",
            user_id: null,
            role_id: null
        });
        setUserSuggestions([]);
        setRoleSuggestions([]);
        setShowTable(false);
    };

    const handleUserInput = (input: string) => {
        const suggestions = users.filter(user =>
            `${user.first_name} ${user.last_name}`
                .toLowerCase()
                .includes(input.toLowerCase().trim())
        );
        setUserSuggestions(suggestions);
    };

    const handleRoleInput = (input: string) => {
        const suggestions = roles.filter(role =>
            role.role_name.toLowerCase().includes(input.toLowerCase().trim())
        );
        setRoleSuggestions(suggestions);
    };

    return (
        <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex justify-end mb-4 gap-x-4">
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                    <SlidersHorizontal className="h-4 w-4" />
                </Button>
                <button
                    className="flex rounded-full px-4 py-2 text-sm font-semibold text-white items-center hover:bg-[#6374D4]/10 selected-tab"
                    onClick={() => {
                        setShowFilters(false);
                        handleCreateNewMapping();
                        setShowAdditionalFields(true);
                    }}
                >
                    Add User-Role Mapping
                </button>
            </div>

            {showFilters && (
                <div className="p-4 bg-white rounded-2xl shadow-md space-y-4 overflow-x-visible">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        <div className="relative">
                            <OutlinedTextField
                                label="User Name"
                                name="user_name"
                                value={filterFields.user_name}
                                onChange={(e) => {
                                    const input = e.target.value;
                                    handleUserInput(input);
                                    setFilterFields((prev: any) => ({
                                        ...prev,
                                        user_name: input,
                                        user_id: null
                                    }));
                                }}
                                className="w-full"
                                autoComplete="off"
                            />

                            {userSuggestions.length > 0 && filterFields.user_name && (
                                <ul className="absolute z-50 bg-white border rounded w-full mt-1 max-h-40 overflow-y-auto shadow">
                                    {userSuggestions.map((user) => (
                                        <li
                                            key={user.user_id}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                            onClick={() => {
                                                setFilterFields((prev: any) => ({
                                                    ...prev,
                                                    user_name: `${user.first_name} ${user.last_name}`.trim(),
                                                    user_id: user.user_id
                                                }));
                                                setUserSuggestions([]);
                                            }}
                                        >
                                            {`${user.first_name} ${user.last_name}`.trim()}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="relative">
                            <OutlinedTextField
                                label="Role Name"
                                name="role_name"
                                value={filterFields.role_name}
                                onChange={(e) => {
                                    const input = e.target.value;
                                    handleRoleInput(input);
                                    setFilterFields((prev: any) => ({
                                        ...prev,
                                        role_name: input,
                                        role_id: null
                                    }));
                                }}
                                className="w-full"
                                autoComplete="off"
                            />

                            {roleSuggestions.length > 0 && filterFields.role_name && (
                                <ul className="absolute z-50 bg-white border rounded w-full mt-1 max-h-40 overflow-y-auto shadow">
                                    {roleSuggestions.map((role) => (
                                        <li
                                            key={role.id}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                            onClick={() => {
                                                setFilterFields((prev: any) => ({
                                                    ...prev,
                                                    role_name: role.role_name,
                                                    role_id: role.id
                                                }));
                                                setRoleSuggestions([]);
                                            }}
                                        >
                                            {role.role_name}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end mt-4 space-x-2">


                        <Button
                            variant="outlineBlue"
                            className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
                            onClick={handleSearch}
                            disabled={isLoading || isSearchDisabled}
                        >
                            {isLoading ? (
                                <span className="loader" />
                            ) : (
                                <>
                                    Search
                                </>
                            )}
                        </Button>
                        <Button
                            variant="outlineBlue"
                            className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
                            onClick={clearFilters}
                            disabled={isLoading || isSearchDisabled}
                        >
                            Clear
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}