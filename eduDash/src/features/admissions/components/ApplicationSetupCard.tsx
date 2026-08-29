import React from 'react';
import { UseFormRegister, Control, Controller } from 'react-hook-form';
import { AdmissionFormValues } from '../types/admissions';
import { FormFieldError } from '@/components/common/FormFieldError';
import { DatePicker } from '@/components/common/DatePicker';

interface ApplicationSetupCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
}

export const ApplicationSetupCard: React.FC<ApplicationSetupCardProps> = ({
  register,
  control,
}) => {
  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          1. Application Setup
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Admission placement and intake information.
        </p>
      </div>

      {/* Row 1: Application ID, Application Date, Link Existing Inquiry */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Application ID (Auto-generated) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Application ID <span className="text-content-subtle font-normal">(Auto-generated)</span>
          </label>
          <input
            type="text"
            {...register('applicationId')}
            disabled
            className="w-full px-3.5 py-2 text-sm bg-app/50 border border-divider rounded-xl text-content-muted font-medium outline-none cursor-not-allowed"
          />
        </div>

        {/* 2. Application Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Application Date <span className="text-red-500">*</span>
          </label>
          <Controller
            control={control}
            name="applicationDate"
            render={({ field, fieldState }) => (
              <DatePicker
                value={field.value}
                onChange={field.onChange}
                placeholder="DD / MM / YYYY"
                error={!!fieldState.error}
              />
            )}
          />
          <FormFieldError control={control} name="applicationDate" className="mt-1" />
        </div>

        {/* 3. Link Existing Inquiry */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Link Existing Inquiry <span className="text-content-subtle font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            {...register('linkExistingInquiry')}
            placeholder="e.g. INQ-2026-0042 (optional)"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Academic Year, Campus, Applied Grade, Admission Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* 4. Academic Year */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Academic Year <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('academicYear')}
            placeholder="e.g. 2026-27"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="academicYear" className="mt-1" />
        </div>

        {/* 5. Campus */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Campus <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('campus')}
            placeholder="e.g. Main Campus"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="campus" className="mt-1" />
        </div>

        {/* 6. Applied Grade */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Applied Grade <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('appliedGrade')}
            placeholder="e.g. Grade 1"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="appliedGrade" className="mt-1" />
        </div>

        {/* 7. Admission Type */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Admission Type <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('admissionType')}
            placeholder="e.g. Regular"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="admissionType" className="mt-1" />
        </div>
      </div>

      {/* Row 3: Admission Source, Assigned To, Admission Category */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 8. Admission Source */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Admission Source <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('admissionSource')}
            placeholder="e.g. Walk-in Inquiry"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="admissionSource" className="mt-1" />
        </div>

        {/* 9. Assigned To */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Assigned To <span className="text-content-subtle font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            {...register('assignedTo')}
            placeholder="e.g. Tyler Max"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>

        {/* 10. Admission Category */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Admission Category <span className="text-content-subtle font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            {...register('admissionCategory')}
            placeholder="e.g. Regular"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
        </div>
      </div>
    </div>
  );
};
