import React from 'react'
import { Button } from '@workspace/ui/components/button'
import { OutlinedTextField } from "@workspace/ui/components/outlinedInputField";
interface UserMasterFilterSectionProps {
  showFilters: boolean;
  filterData: {
    user_code: string;
    employee_id: number | string;
    designation: string;
    department: string;
    email: string;
    first_name: string;
    last_name: string;
  };
  handleFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClearFilters: () => void;
  onSearch: () => void;
  loading?: boolean;
}

const UserMasterFilterSection: React.FC<UserMasterFilterSectionProps> = ({
  showFilters,
  filterData,
  handleFilterChange,
  handleClearFilters,
  onSearch,
  loading = false,
}) => {
  if (!showFilters) return null;

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Search Users</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <OutlinedTextField
          label="User Code"
          name="user_code"
          className="w-full"
          value={filterData.user_code}
          onChange={handleFilterChange}
          disabled={loading}
        />
        <OutlinedTextField
          label="First Name"
          name="first_name"
          className="w-full"
          value={filterData.first_name}
          onChange={handleFilterChange}
          disabled={loading}
        />
        <OutlinedTextField
          label="Last Name"
          name="last_name"
          className="w-full"
          value={filterData.last_name}
          onChange={handleFilterChange}
          disabled={loading}
        />
        <OutlinedTextField
          label="Email ID"
          name="email"
          type="email"
          className="w-full"
          value={filterData.email}
          onChange={handleFilterChange}
          disabled={loading}
        />
        <OutlinedTextField
          label="Title/Designation"
          name="designation"
          className="w-full"
          value={filterData.designation}
          onChange={handleFilterChange}
          disabled={loading}
        />
        <OutlinedTextField
          label="Department"
          name="department"
          className="w-full"
          value={filterData.department}
          onChange={handleFilterChange}
          disabled={loading}
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
        <Button
          variant="outlineBlue"
          className="flex items-center justify-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
          onClick={onSearch}
          type="button"
          disabled={loading}
        >
          Search
        </Button>
        <Button
          variant="outlineBlue"
          className="flex items-center justify-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
          onClick={handleClearFilters}
          type="button"
          disabled={loading}
        >
          Clear
        </Button>
      </div>
    </div>
  )
}

export default UserMasterFilterSection