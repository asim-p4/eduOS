import React from 'react';
import { UseFormRegister, Control } from 'react-hook-form';
import { AdmissionFormValues } from '../types/admissions';
import { FormFieldError } from '@/components/common/FormFieldError';
import { Button } from '@/components/common/Button';

interface ApplicationConfirmationCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
  isSubmitting?: boolean;
}

export const ApplicationConfirmationCard: React.FC<ApplicationConfirmationCardProps> = ({
  register,
  control,
  isSubmitting = false,
}) => {
  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          Application Confirmation
        </h2>
      </div>

      {/* Consent Checkboxes (Both Mandatory) */}
      <div className="space-y-3">
        <div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              {...register('guardianConsentReviewed')}
              className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
            />
            <span className="text-xs font-medium text-content-body">
              Guardian information has been reviewed and consent obtained. <span className="text-red-500">*</span>
            </span>
          </label>
          <FormFieldError control={control} name="guardianConsentReviewed" className="mt-1" />
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              {...register('sendAcknowledgement')}
              className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
            />
            <span className="text-xs font-medium text-content-body">
              Send application acknowledgement to guardian after creation. <span className="text-red-500">*</span>
            </span>
          </label>
          <FormFieldError control={control} name="sendAcknowledgement" className="mt-1" />
        </div>
      </div>

      {/* Bottom Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-divider">
        {/* Next Stage Info Pill */}
        <div className="bg-noticebg px-3.5 py-1.5 rounded-xl text-xs font-medium text-brand">
          Next stage after creation: Documents
        </div>

        {/* Buttons (Save Draft + Create Application, no Cancel button!) */}
        <div className="flex items-center gap-3">
          <Button type="button" variant="secondary" disabled={isSubmitting}>
            Save Draft
          </Button>

          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating Application...' : 'Create Application'}
          </Button>
        </div>
      </div>
    </div>
  );
};
