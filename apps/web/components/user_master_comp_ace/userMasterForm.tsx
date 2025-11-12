"use client";

import { Button } from "../../../../packages/ui/src/components/button";
import { Input } from "../../../../packages/ui/src/components/input";
import React from "react";
import { OutlinedTextField } from "@workspace/ui/components/outlinedInputField";

interface UserMasterFormProps {
  formData: {
    user_code: string;
    employeeId: string;
    designation: string;
    department: string;
    email: string;
    firstName: string;
    lastName: string;
    password?: string;
  };
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  disabled: boolean;
  isEditMode: boolean;
  loading: boolean;
  onClear: () => void;
}

export default function UserMasterForm({
  formData,
  handleChange,
  handleSubmit,
  disabled,
  isEditMode,
  loading,
}: UserMasterFormProps) {
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <OutlinedTextField
            type="text"
            name="user_code"
            label="User Code *"
            value={formData.user_code}
            onChange={handleChange}
            required
            disabled={loading}
          />

          <OutlinedTextField
            type="text"
            name="firstName"
            label="First Name *"
            value={formData.firstName}
            onChange={handleChange}
            required
            disabled={loading}
          />

          <OutlinedTextField
            type="text"
            name="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            disabled={loading}
          />

          <OutlinedTextField
            type="email"
            name="email"
            label="Email ID *"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />

          {/* 🔐 Password Field - Clearly visible and correctly placed */}
          <OutlinedTextField
            type="password"
            name="password"
            label={
              isEditMode
                ? "Password (Leave blank to keep existing)"
                : "Password *"
            }
            value={formData.password || ""}
            onChange={handleChange}
            required={!isEditMode}
            disabled={loading}
          />

          <OutlinedTextField
            type="text"
            name="designation"
            label="Title/Designation *"
            value={formData.designation}
            onChange={handleChange}
            required
            disabled={loading}
          />

          <OutlinedTextField
            type="text"
            name="department"
            label="Department *"
            value={formData.department}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            type="submit"
            variant="outlineBlue"
            className="flex items-center justify-center border border-[#6374D4] text-[#6374D4]"
            disabled={loading}
          >
            {isEditMode ? "Update" : "Submit"}
          </Button>
        </div>
      </form>
    </>
  );
}
