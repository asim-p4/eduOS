import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { ChevronDown } from 'lucide-react';
import { AddRoleFormValues } from '../types/roles';
import { DEPARTMENTS_LIST } from '../data/modules.mock';

interface RoleDetailsCardProps {
  register: UseFormRegister<AddRoleFormValues>;
  errors: FieldErrors<AddRoleFormValues>;
}

export const RoleDetailsCard: React.FC<RoleDetailsCardProps> = ({ register, errors }) => {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          Role details
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Basic setup for this role.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-3.5">
        {/* Role Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Role name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('roleName', {
              required: 'Role name is required',
              validate: (val) =>
                val.trim().length >= 3 || 'Role name must be at least 3 characters',
            })}
            placeholder="e.g. Academic Coordinator"
            className={`w-full px-3.5 py-2 text-sm bg-card border rounded-xl text-content-body placeholder:text-content-subtle outline-none transition-colors ${
              errors.roleName
                ? 'border-red-500 focus:border-red-500 bg-red-50/20'
                : 'border-divider focus:border-brand'
            }`}
          />
          {errors.roleName && (
            <p className="text-[11px] font-medium text-red-500 mt-1">
              {errors.roleName.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Description <span className="text-content-subtle font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            {...register('description')}
            placeholder="e.g. Academic operations & quality"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>

        {/* Department Select */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Department <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              {...register('department', { required: 'Department is required' })}
              defaultValue=""
              className={`w-full px-3.5 py-2 text-sm bg-card border rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer ${
                errors.department
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-divider focus:border-brand'
              }`}
            >
              <option value="" disabled>
                Select department...
              </option>
              {DEPARTMENTS_LIST.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          {errors.department && (
            <p className="text-[11px] font-medium text-red-500 mt-1">
              {errors.department.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
