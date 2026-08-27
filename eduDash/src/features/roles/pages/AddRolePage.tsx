import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { RolesHeader } from "../components/RolesHeader";
import { Button } from "../components/Button";
import { AddRoleForm } from "../components/AddRoleForm";

export const AddRolePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-app space-y-6">
      {/* 1. Header with "Back to Roles" Button */}
      <RolesHeader
        title="Add Role & Permissions"
        subtitle="Define the role, choose a dashboard, then control exactly what the role can access."
      >
        <Button
          type="button"
          variant="secondary"
          icon={ArrowLeft}
          onClick={() => navigate("/roles")}
        >
          Back to Roles
        </Button>
      </RolesHeader>

      {/* 2. Isolated Form Component */}
      <AddRoleForm />
    </div>
  );
};
