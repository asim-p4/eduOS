import React from 'react';
import { UseFormRegister, Control, useWatch } from 'react-hook-form';
import { ChevronDown } from 'lucide-react';
import { AdmissionFormValues } from '../types/admissions';
import { FormFieldError } from '@/components/common/FormFieldError';

interface FeesDetailCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
}

export const FeesDetailCard: React.FC<FeesDetailCardProps> = ({
  register,
  control,
}) => {
  const anyDiscount = useWatch({
    control,
    name: 'anyDiscount',
  });

  const showDiscountFields = anyDiscount !== 'No';

  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          5. Fees Detail
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Fee breakdown and discount information for the application.
        </p>
      </div>

      {/* Row 1: Total Fees, Any Discount */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Total Fees (Mandatory) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Total Fees <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('totalFees')}
            placeholder="Enter total fees (e.g. 50000 or 50,000)"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="totalFees" className="mt-1" />
        </div>

        {/* Any Discount */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Any Discount
          </label>
          <div className="relative">
            <select
              {...register('anyDiscount')}
              defaultValue="Yes"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="anyDiscount" className="mt-1" />
        </div>
      </div>

      {/* Row 2: Discount % and Reason for Discount (Conditional) */}
      {showDiscountFields && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Discount % */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-content-main">
              Discount %
            </label>
            <input
              type="text"
              {...register('discountPercentage')}
              placeholder="Enter Percentage (e.g. 10)"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
            />
            <FormFieldError control={control} name="discountPercentage" className="mt-1" />
          </div>

          {/* Reason for Discount */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-content-main">
              Reason for Discount
            </label>
            <input
              type="text"
              {...register('discountReason')}
              placeholder="Enter reason (e.g. Sibling discount)"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
            />
            <FormFieldError control={control} name="discountReason" className="mt-1" />
          </div>
        </div>
      )}
    </div>
  );
};
