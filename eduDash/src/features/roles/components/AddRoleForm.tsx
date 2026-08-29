import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import { AddRoleFormValues, CreateRolePayload } from "../types/roles";
import { useModules } from "../hooks/useModules";
import { addRoleSchema } from "../utils/roleValidation.utils";
import { useCreateRole } from "../hooks/useCreateRole";
import { Button } from "@/components/common/Button";
import { RoleDetailsCard } from "./RoleDetailsCard";
import { RoleSummaryCard } from "./RoleSummaryCard";
import { ModulePermissionsTable } from "./ModulePermissionsTable";
import { FormFieldError } from "@/components/common/FormFieldError";

export const AddRoleForm: React.FC = () => {
  const navigate = useNavigate();

  // Live modules hook
  const { data: modules = [] } = useModules();

  // TanStack Query custom mutation hook
  const { mutate: createRole, isPending, error } = useCreateRole();

  // Extract server error message if API fails
  const serverErrorMessage = error?.response?.data?.message;

  // Zero-render form brain: errors are no longer destructured here!
  const {
    register,
    control,
    setValue,
    handleSubmit,
  } = useForm<AddRoleFormValues>({
    resolver: zodResolver(addRoleSchema),
    defaultValues: {
      roleName: "",
      description: "",
      department: "",
      permissions: {},
    },
    mode: "onTouched",
  });

  // Handle Form Submission
  const onSubmit = (data: AddRoleFormValues) => {
    // Direct mapping from clean array state to API payload (guaranteed by TypeScript)
    const formattedPermissions = Object.entries(data.permissions).map(
      ([moduleName, actions]) => ({
        module: moduleName,
        actions,
      }),
    );

    const apiPayload: CreateRolePayload = {
      name: data.roleName.trim(),
      description: data.description.trim(),
      department: data.department,
      type: "Custom",
      status: "Active",
      permissions: formattedPermissions,
    };

    // Trigger TanStack Query mutation
    console.log(apiPayload);
    
    // createRole(apiPayload);
  };

  console.log("render add role form");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 12-Column CSS Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
        {/* Left Column */}
        <div className="lg:col-span-3 bg-card border border-secondary rounded-2xl p-6 space-y-6 shadow-xs h-fit">
          <RoleDetailsCard register={register} control={control} />

          <div className="h-px bg-divider" />

          {/* RoleSummaryCard isolates its own subscriptions via useWatch */}
          <RoleSummaryCard
            control={control}
            totalModulesCount={modules.length}
          />
        </div>

        {/* Right Column: Module Permissions Matrix */}
        <div className="lg:col-span-9">
          <ModulePermissionsTable control={control} setValue={setValue} />
        </div>
      </div>

      {/* Bottom Footer Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-divider">
        <Button
          type="button"
          variant="secondary"
          icon={ArrowLeft}
          onClick={() => navigate("/roles")}
        >
          Back to Roles
        </Button>

        <div className="flex items-center gap-4">
          {/* Isolated field error component for permissions */}
          <FormFieldError control={control} name="permissions" />

          {/* Server Error Message if API fails */}
          {serverErrorMessage && (
            <p className="text-xs font-semibold text-red-500">
              {serverErrorMessage}
            </p>
          )}

          <Button type="button" variant="secondary" disabled={isPending}>
            Save as Draft
          </Button>

          <Button type="submit" variant="primary" disabled={isPending}>
            {isPending ? "Creating Role..." : "Create Role"}
          </Button>
        </div>
      </div>
    </form>
  );
};
