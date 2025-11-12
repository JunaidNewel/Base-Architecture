// components/RoleMasterForm.tsx
import React from "react";
import { Label } from "@workspace/ui/components/label";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Loader2 } from "lucide-react";
import { OutlinedTextField } from "@workspace/ui/components/outlinedInputField";

interface RoleMasterFormProps {
    roleDetails: {
        role_name: string;
        role_desc: string;
        id: string;
    };
    setRoleDetails: React.Dispatch<React.SetStateAction<any>>;
    formErrors: {
        role_name: string;
        role_desc: string;
    };
    isEditMode: boolean;
    isSubmitting: boolean;
    onSubmit: (e: React.FormEvent) => void;
    onCancel: () => void;
}

const RoleMasterForm: React.FC<RoleMasterFormProps> = ({
    roleDetails,
    setRoleDetails,
    formErrors,
    isEditMode,
    isSubmitting,
    onSubmit,
    onCancel,
}) => {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-6">
                <div className="flex flex-col">
                    <OutlinedTextField
                        id="role_name"
                        name="role_name"
                        label="Enter Role Name"
                        className={`w-full ${formErrors.role_name ? "border-red-500" : ""}`}
                        value={roleDetails.role_name}
                        onChange={(e) => setRoleDetails((prev: any) => ({ ...prev, role_name: e.target.value }))}
                        disabled={isSubmitting}
                    />
                    {formErrors.role_name && (
                        <span className="text-sm text-red-600 mt-1">{formErrors.role_name}</span>
                    )}
                </div>

                <div className="flex flex-col">
                    <OutlinedTextField
                        id="role_desc"
                        name="role_desc"
                        label="Enter Role Description"
                        className={`w-full ${formErrors.role_desc ? "border-red-500" : ""}`}
                        value={roleDetails.role_desc}
                        onChange={(e) => setRoleDetails((prev: any) => ({ ...prev, role_desc: e.target.value }))}
                        disabled={isSubmitting}
                    />
                    {formErrors.role_desc && (
                        <span className="text-sm text-red-600 mt-1">{formErrors.role_desc}</span>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button
                    variant="outlineBlue"
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10"
                >
                    Cancel
                </Button>
                <Button
                    variant="outlineBlue"
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center border border-[#6374D4] text-[#6374D4] hover:bg-[#6374D4]/10" 
                >
                    {isEditMode ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
};

export default RoleMasterForm;