import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/header/PageHeader";
import { Button } from "@/components/common/Button";
import { AddRoleForm } from "../components/AddRoleForm";

export const AddRolePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-app space-y-6">
      {/* 1. Header with "Back to Roles" Button */}
      <PageHeader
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
      </PageHeader>

      {/* 2. Isolated Form Component */}
      <AddRoleForm />
    </div>
  );
};
