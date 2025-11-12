"use client";
import React, { useState, useMemo, useCallback, useEffect } from "react";
import UserMasterFilterSection from "./userMasterFilterSection";
import UserMasterForm from "./userMasterForm";
import UserMasterTable from "./userMasterTable";
import { columns } from "./userMasterColumns";
import { Button } from "../../../../packages/ui/src/components/button";
import { SlidersHorizontal } from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getFacetedUniqueValues,
  PaginationState,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
} from "@tanstack/react-table";
import {
  UserData,
  SearchUserParams,
  UpdateUserData,
} from "../../Utils/Interface";
import { toast } from "@workspace/ui/hooks/use-toast";
import {
  getMasterUserDetail,
  getUserById,
  createUser,
  updateUserDetail,
} from "../../services/api-service";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../packages/ui/src/components/dialog";

export default function UserMaster() {
  const [showFilterSection, setShowFilterSection] = useState(true);
  const [showTable, setShowTable] = useState(false);
  const [isAddUserFormOpen, setIsAddUserFormOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentEditUserId, setCurrentEditUserId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState<UserData[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [sorting, setSorting] = useState<SortingState>([{ id: "first_name", desc: false }]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [formData, setFormData] = useState({
    user_code: "",
    employeeId: "",
    designation: "",
    department: "",
    email: "",
    firstName: "",
    lastName: "",
    password: "",
  });

  const [originalPassword, setOriginalPassword] = useState("");

  const [filterData, setFilterData] = useState({
    user_code: "",
    employee_id: "",
    designation: "",
    department: "",
    email: "",
    first_name: "",
    last_name: "",
  });

  const handleEdit = useCallback(async (rowData: UserData) => {
    try {
      setLoading(true);
      const response = await getUserById(rowData.user_id);
      const userData = response.data;

      if (userData) {
        setFormData({
          user_code: userData.user_code || "",
          employeeId: userData.user_id?.toString() || "",
          designation: userData.title || "",
          department: userData.department || "",
          email: userData.email_id || "",
          firstName: userData.first_name || "",
          lastName: userData.last_name || "",
          password: "", // Leave blank to allow user to enter new password
        });

        setOriginalPassword(userData.password || ""); // store original password
        setCurrentEditUserId(userData.user_id);
        setIsEditMode(true);
        setIsAddUserFormOpen(true);
        setShowFilterSection(false);
        setShowTable(false);
      }
    } catch (error) {
      console.error("Failed to fetch user details for edit:", error);
      toast({
        title: "Error",
        description: "Failed to load user details for editing.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleFormClear = useCallback(() => {
    setFormData({
      user_code: "",
      employeeId: "",
      designation: "",
      department: "",
      email: "",
      firstName: "",
      lastName: "",
      password: "",
    });
    setOriginalPassword("");
    setCurrentEditUserId(null);
    setIsEditMode(false);
    setIsAddUserFormOpen(false);
    setShowTable(true);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        setLoading(true);
        if (isEditMode && currentEditUserId) {
          const updatePayload: UpdateUserData = {
            user_code: formData.user_code,
            first_name: formData.firstName,
            last_name: formData.lastName,
            email_id: formData.email,
            title: formData.designation,
            department: formData.department,
            modified_by: "system",
            password: formData.password?.trim() ? formData.password : originalPassword,
          };

          const response = await updateUserDetail(currentEditUserId, updatePayload);
          if (response.data) {
            toast({
              title: "Success",
              description: "User updated successfully!",
              variant: "default",
            });
          }
        } else {
          const payload = {
            user_code: formData.user_code,
            first_name: formData.firstName || formData.user_code,
            last_name: formData.lastName || "",
            email_id: formData.email,
            title: formData.designation,
            department: formData.department,
            is_active: 1,
            created_by: "system",
            created_date: new Date().toISOString(),
            modified_by: "system",
            modified_date: new Date().toISOString(),
            password: formData.password,
          };

          const response = await createUser(payload);
          if (response.id) {
            toast({
              title: "Success",
              description: "User created successfully!",
              variant: "default",
            });
          } else {
            toast({
              title: "Error",
              description: response.error,
              variant: "destructive",
            });
          }
        }

        handleFormClear();
        setShowFilterSection(false);
        setShowTable(true);
      } catch (error) {
        console.error("Failed to save user:", error);
        toast({
          title: "Error",
          description: isEditMode ? "Failed to update user." : "Failed to create user.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [formData, isEditMode, currentEditUserId, originalPassword, handleFormClear]
  );

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilterData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilterData({
      user_code: "",
      employee_id: "",
      designation: "",
      department: "",
      email: "",
      first_name: "",
      last_name: "",
    });
  }, []);

  const handleSearch = useCallback(async () => {
    const hasFilters = Object.values(filterData).some((val) => val.trim() !== "");

    if (!hasFilters) {
      toast({
        title: "Validation Error",
        description: "Please fill at least one search criteria to perform the search.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      const searchParams: SearchUserParams = {
        user_code: filterData.user_code,
        // employee_id: filterData.employee_id,
        title: filterData.designation,
        department: filterData.department,
        email_id: filterData.email, // only email_id is sent
        first_name: filterData.first_name,
        last_name: filterData.last_name,
        is_active: 1,
      };

      const response = await getMasterUserDetail(searchParams);
      setTableData(response.data || []);
      toast({
        title: "Success",
        description: `Found ${response.count || 0} users matching your criteria.`,
        variant: "default",
      });
      setShowTable(true)
    } catch (error) {
      console.error("Failed to search users:", error);
      toast({
        title: "Error",
        description: "Failed to search users.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [filterData]);

  const handleFilterButton = useCallback(() => {
    setShowFilterSection((prev) => !prev);
    setIsAddUserFormOpen(false);
    setShowTable(!showFilterSection);
    setCurrentEditUserId(null);
    setIsEditMode(false);
  }, [showFilterSection]);

  const memoizedColumns = useMemo(() => columns(handleEdit), [handleEdit]);

  const tableProps = useReactTable({
    data: tableData,
    columns: memoizedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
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

  return (
    <div className="space-y-4">
      <div className="flex gap-4 justify-end">
        <Button
          variant="outline"
          type="button"
          className="flex items-center gap-2"
          onClick={handleFilterButton}
          disabled={loading}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>

        <Dialog open={isAddUserFormOpen} onOpenChange={setIsAddUserFormOpen}>
          <DialogTrigger asChild>
            <Button
              className="flex rounded-full px-4 py-2 text-sm font-semibold text-white items-center hover:bg-[#6374D4]/10 selected-tab"
              onClick={() => {
                handleFormClear();
                setIsAddUserFormOpen(true);
                setShowFilterSection(false);
                setShowTable(false);
              }}
              disabled={loading}
            >
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Update User" : "Add New User"}
              </DialogTitle>
            </DialogHeader>
            <UserMasterForm
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              disabled={false}
              isEditMode={isEditMode}
              loading={loading}
              onClear={handleFormClear}
            />
          </DialogContent>
        </Dialog>
      </div>

      {showFilterSection && (
        <UserMasterFilterSection
          showFilters={true}
          filterData={filterData}
          handleFilterChange={handleFilterChange}
          handleClearFilters={handleClearFilters}
          onSearch={handleSearch}
          loading={loading}
        />
      )}

      {showTable && <UserMasterTable tableProps={tableProps} loading={loading} />}
    </div>
  );
}
