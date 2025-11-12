import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Search, SlidersHorizontal } from "lucide-react";

interface RoleFilterSectionProps {
    filterFields: {
        role_name: string;
    };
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
    handleCreateNewRole: () => void;
    setShowAdditionalFields: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function RolmasterFilterSection({
    filterFields,
    setFilterFields,
    handleFilterChange,
    handleSearch,
    isLoading,
    isSearchDisabled,
    showFilters,
    setShowFilters,
    setShowTable,
    handleCreateNewRole,
    setShowAdditionalFields
}: RoleFilterSectionProps) {
    const clearFilters = () => {
        setFilterFields({
            role_name: ""
        });
        setShowTable(false);
    };

    return (
        <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex justify-end mb-4 gap-x-4">
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                    <SlidersHorizontal className="h-4 w-4" />
                </Button>
                <Button
                    className="flex rounded-full px-4 py-2 text-sm font-semibold text-white items-center hover:bg-[#6374D4]/10 selected-tab"
                    onClick={() => {
                        setShowFilters(false);
                        handleCreateNewRole();
                        setShowAdditionalFields(true);
                    }}
                >
                    Add Role
                </Button>
            </div>

            {showFilters && (
                <div className="p-4 bg-white rounded-2xl shadow-md overflow-x-auto">
                    <div className="flex flex-col md:flex-row md:items-end gap-4 w-full">
                        <Input placeholder="Role Name" name="role_name" value={filterFields.role_name} onChange={handleFilterChange} className="w-full md:max-w-lg md:flex-1" />
                        <div className="flex gap-2 md:ml-auto">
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
                                        <Search className="opacity-60 mr-2" size={16} strokeWidth={2} />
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
                </div>
            )}
        </div>
    );
}