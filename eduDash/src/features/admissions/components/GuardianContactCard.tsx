import React from 'react';
import { UseFormRegister, Control, Controller } from 'react-hook-form';
import { AdmissionFormValues } from '../types/admissions';
import { formatCnicString } from '../utils/admissionValidation.utils';
import { FormFieldError } from '@/components/common/FormFieldError';

interface GuardianContactCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
}

export const GuardianContactCard: React.FC<GuardianContactCardProps> = ({
  register,
  control,
}) => {
  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          3. Guardian & Contact
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Primary family contact used for admission communication.
        </p>
      </div>

      {/* Row 1: Father Name, Mother Name, Primary Guardian */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Father Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Father Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('fatherName')}
            placeholder="Enter father name"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="fatherName" className="mt-1" />
        </div>

        {/* Mother Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Mother Name
          </label>
          <input
            type="text"
            {...register('motherName')}
            placeholder="Enter mother name"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="motherName" className="mt-1" />
        </div>

        {/* Primary Guardian (Simple Text Input) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Primary Guardian <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('primaryGuardian')}
            placeholder="e.g. Father"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="primaryGuardian" className="mt-1" />
        </div>
      </div>

      {/* Row 2: Relation, Guardian Mobile, Email Address, Occupation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Relation (Simple Text Input) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Relation <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('relation')}
            placeholder="e.g. Father"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="relation" className="mt-1" />
        </div>

        {/* Guardian Mobile */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Guardian Mobile <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('guardianMobile')}
            placeholder="+92 3XX XXXXXXX"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="guardianMobile" className="mt-1" />
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Email Address
          </label>
          <input
            type="email"
            {...register('emailAddress')}
            placeholder="Enter email address"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="emailAddress" className="mt-1" />
        </div>

        {/* Occupation */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Occupation
          </label>
          <input
            type="text"
            {...register('occupation')}
            placeholder="Enter occupation"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="occupation" className="mt-1" />
        </div>
      </div>

      {/* Row 3: Guardian CNIC, Guardian Address */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Guardian CNIC with Automatic Masking & Validation */}
        <div className="md:col-span-1 space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Guardian CNIC <span className="text-red-500">*</span>
          </label>
          <Controller
            control={control}
            name="guardianCnic"
            render={({ field }) => (
              <input
                type="text"
                value={field.value || ''}
                onChange={(e) => field.onChange(formatCnicString(e.target.value))}
                placeholder="XXXXX-XXXXXXX-X"
                maxLength={15}
                className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors font-mono tracking-wide"
              />
            )}
          />
          <FormFieldError control={control} name="guardianCnic" className="mt-1" />
        </div>

        {/* Guardian Address */}
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Guardian Address
          </label>
          <input
            type="text"
            {...register('guardianAddress')}
            placeholder="Same as student / enter address"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="guardianAddress" className="mt-1" />
        </div>
      </div>

      {/* Checkbox: Same Address as Student */}
      <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
        <input
          type="checkbox"
          {...register('sameAddressAsStudent')}
          defaultChecked
          className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
        />
        <span className="text-xs font-medium text-content-body">
          Guardian address is same as student address
        </span>
      </label>
    </div>
  );
};
