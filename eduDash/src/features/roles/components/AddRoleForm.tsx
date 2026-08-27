import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { ArrowLeft } from 'lucide-react';
import { AddRoleFormValues, PermissionAction } from '../types/roles';
import { INITIAL_MODULES_PERMISSIONS } from '../data/modules.mock';
import { Button } from './Button';
import { RoleDetailsCard } from './RoleDetailsCard';
import { RoleSummaryCard } from './RoleSummaryCard';
import { ModulePermissionsTable } from './ModulePermissionsTable';

export const AddRoleForm: React.FC = () => {
  const navigate = useNavigate();
  const [permissionError, setPermissionError] = useState<string>('');

  // Default permissions: all unchecked
  const defaultPermissions = useMemo(() => {
    const map: Record<string, Record<PermissionAction, boolean>> = {};
    INITIAL_MODULES_PERMISSIONS.forEach((mod) => {
      map[mod.id] = {
        view: false,
        create: false,
        edit: false,
        delete: false,
        manage: false,
      };
    });
    return map;
  }, []);

  // React Hook Form
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<AddRoleFormValues>({
    defaultValues: {
      roleName: '',
      description: '',
      department: '',
      permissions: defaultPermissions,
    },
    mode: 'onTouched',
  });

  // Live real-time reactive watch of permissions and department
  const watchedPermissions = useWatch({
    control,
    name: 'permissions',
    defaultValue: defaultPermissions,
  });

  const watchedDepartment = useWatch({
    control,
    name: 'department',
    defaultValue: '',
  });

  // Live real-time statistics calculation
  const { modulesSelectedCount, permissionsCount } = useMemo(() => {
    let modCount = 0;
    let permCount = 0;

    Object.values(watchedPermissions || {}).forEach((actions) => {
      let hasAny = false;
      Object.values(actions || {}).forEach((enabled) => {
        if (enabled) {
          permCount += 1;
          hasAny = true;
        }
      });
      if (hasAny) {
        modCount += 1;
      }
    });

    return {
      modulesSelectedCount: modCount,
      permissionsCount: permCount,
    };
  }, [watchedPermissions]);

  // Handle Form Submission
  const onSubmit = (data: AddRoleFormValues) => {
    // Validation: At least one module permission is compulsory
    if (permissionsCount === 0) {
      setPermissionError('Please select at least one module permission.');
      return;
    }

    setPermissionError('');

    // Transform: Include ONLY the modules that have at least 1 action enabled!
    const formattedPermissions = Object.entries(data.permissions)
      .map(([moduleId, actions]) => {
        const enabledActions = (Object.entries(actions) as [PermissionAction, boolean][])
          .filter(([, isEnabled]) => isEnabled)
          .map(([action]) => action);

        return {
          module: moduleId,
          actions: enabledActions,
        };
      })
      .filter((item) => item.actions.length > 0); // Discard any modules with 0 permissions!

    // Final clean payload - zero extra unselected modules, zero false flags
    const apiPayload = {
      name: data.roleName.trim(),
      description: data.description?.trim() || '',
      department: data.department,
      type: 'Custom',
      status: 'Active',
      permissions: formattedPermissions,
    };

    // Clean DevTools console output
    console.log('%c🚀 CREATE ROLE PAYLOAD (Ready for Server):', 'color: #2563EB; font-weight: bold; font-size: 13px;');
    console.log(apiPayload);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 12-Column CSS Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
        {/* Left Column */}
        <div className="lg:col-span-3 bg-card border border-secondary rounded-2xl p-6 space-y-6 shadow-xs h-fit">
          <RoleDetailsCard register={register} errors={errors} />
          
          <div className="h-px bg-divider" />

          <RoleSummaryCard
            modulesSelectedCount={modulesSelectedCount}
            totalModulesCount={INITIAL_MODULES_PERMISSIONS.length}
            permissionsCount={permissionsCount}
            selectedDepartment={watchedDepartment}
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
          onClick={() => navigate('/roles')}
        >
          Back to Roles
        </Button>

        <div className="flex items-center gap-4">
          {/* Permission Error Message */}
          {permissionError && (
            <p className="text-xs font-semibold text-red-500">
              {permissionError}
            </p>
          )}

          <Button type="button" variant="secondary">
            Save as Draft
          </Button>

          <Button type="submit" variant="primary">
            Create Role
          </Button>
        </div>
      </div>
    </form>
  );
};
