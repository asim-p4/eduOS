import React from 'react';
import { UseFormRegister, Control } from 'react-hook-form';
import { ChevronDown } from 'lucide-react';
import { AdmissionFormValues } from '../types/admissions';
import { FormFieldError } from '@/components/common/FormFieldError';

interface PreviousEducationCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
}

const SLC_STATUSES = ['Submitted', 'Pending', 'Not Applicable'];
const YES_NO_OPTIONS = ['No', 'Yes'];

export const PreviousEducationCard: React.FC<PreviousEducationCardProps> = ({
  register,
  control,
}) => {
  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header with (Optional) badge */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          4. Previous Education & Admission Needs <span className="text-content-subtle font-normal text-xs">(Optional)</span>
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Placement history and supporting information for assessment.
        </p>
      </div>

      {/* Row 1: Previous School, Previous Class, Last Result, SLC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Previous School */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Previous School
          </label>
          <input
            type="text"
            {...register('previousSchool')}
            placeholder="Enter previous school"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="previousSchool" className="mt-1" />
        </div>

        {/* Previous Class */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Previous Class
          </label>
          <input
            type="text"
            {...register('previousClass')}
            placeholder="e.g. Grade 1"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="previousClass" className="mt-1" />
        </div>

        {/* Last Result */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Last Result
          </label>
          <input
            type="text"
            {...register('lastResult')}
            placeholder="Enter % / grade"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="lastResult" className="mt-1" />
        </div>

        {/* School Leaving Certificate */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            School Leaving Certificate
          </label>
          <div className="relative">
            <select
              {...register('schoolLeavingCertificate')}
              defaultValue=""
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="">Select status</option>
              {SLC_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="schoolLeavingCertificate" className="mt-1" />
        </div>
      </div>

      {/* Row 2: Transport Required, Sibling in School, Sibling ID, Preferred Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Transport Required */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Transport Required
          </label>
          <div className="relative">
            <select
              {...register('transportRequired')}
              defaultValue="No"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              {YES_NO_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="transportRequired" className="mt-1" />
        </div>

        {/* Sibling in School */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Sibling in School
          </label>
          <div className="relative">
            <select
              {...register('siblingInSchool')}
              defaultValue="No"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              {YES_NO_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="siblingInSchool" className="mt-1" />
        </div>

        {/* Sibling Student ID */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Sibling Student ID
          </label>
          <input
            type="text"
            {...register('siblingStudentId')}
            placeholder="Enter sibling student ID"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="siblingStudentId" className="mt-1" />
        </div>

        {/* Preferred Section */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Preferred Section
          </label>
          <input
            type="text"
            {...register('preferredSection')}
            placeholder="e.g. Section A"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="preferredSection" className="mt-1" />
        </div>
      </div>

      {/* Row 3: Internal Admission Note */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-content-main">
          Internal Admission Note
        </label>
        <input
          type="text"
          {...register('internalAdmissionNote')}
          placeholder="Enter note for admissions team"
          className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
        />
        <FormFieldError control={control} name="internalAdmissionNote" className="mt-1" />
      </div>
    </div>
  );
};
