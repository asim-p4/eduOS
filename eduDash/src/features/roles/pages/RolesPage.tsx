import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus } from "lucide-react";
import { MOCK_ROLES_KPI } from "../data/roles.mock";
import { RolesHeader } from "../components/RolesHeader";
import { Button } from "../components/Button";
import { RolesKpiGrid } from "../components/RolesKpiGrid";
import { RolesTableCard } from "../components/RolesTableCard";

export const RolesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleAddRole = () => {
    navigate("/roles/create");
  };

  return (
    <div className="bg-app space-y-5">
      {/* 1. Dynamic Header with Search & Reusable Button */}
      <RolesHeader
        title="Roles & Permissions"
        subtitle="Create, manage and review role-based access across EduOS."
      >
        <div className="relative w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles..."
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>

        <Button variant="primary" icon={Plus} onClick={handleAddRole}>
          Add Role
        </Button>
      </RolesHeader>

      {/* 2. KPI Metric Cards */}
      <RolesKpiGrid kpi={MOCK_ROLES_KPI} />

      {/* 3. Isolated Roles Table Card (Includes filters, table, and pagination) */}
      <RolesTableCard globalFilter={searchQuery} />
    </div>
  );
};
