import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Eye, EyeOff, CheckCircle2, Circle, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { setPasswordSchema, SetPasswordSchemaType } from '../utils/authValidation.utils';
import { FormFieldError } from '@/components/common/FormFieldError';

interface SetPasswordFormProps {
  token: string;
  onSubmit: (data: SetPasswordSchemaType) => void;
  isLoading?: boolean;
}

export const SetPasswordForm: React.FC<SetPasswordFormProps> = ({
  token,
  onSubmit,
  isLoading = false,
}) => {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    control,
    handleSubmit,
  } = useForm<SetPasswordSchemaType>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: {
      token,
      newPassword: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  });

  const newPassword = useWatch({ control, name: 'newPassword' }) || '';
  const confirmPassword = useWatch({ control, name: 'confirmPassword' }) || '';

  // Password requirements calculation
  const hasMinLength = newPassword.length >= 8;
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecialChar = /[^a-zA-Z0-9]/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Hidden Token Input */}
      <input type="hidden" {...register('token')} value={token} />

      {/* New Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-content-main">
          New Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          <input
            type={showNewPassword ? 'text' : 'password'}
            {...register('newPassword')}
            placeholder="Enter at least 8 characters"
            disabled={isLoading}
            className="w-full pl-10 pr-10 py-2.5 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setShowNewPassword((prev) => !prev)}
            tabIndex={-1}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-content-subtle hover:text-content-body transition-colors p-0.5 cursor-pointer"
          >
            {showNewPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <FormFieldError control={control} name="newPassword" className="mt-1" />
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-content-main">
          Confirm Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            {...register('confirmPassword')}
            placeholder="Re-enter your password"
            disabled={isLoading}
            className="w-full pl-10 pr-10 py-2.5 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            tabIndex={-1}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-content-subtle hover:text-content-body transition-colors p-0.5 cursor-pointer"
          >
            {showConfirmPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <FormFieldError control={control} name="confirmPassword" className="mt-1" />
      </div>

      {/* Password Requirements Checklist */}
      <div className="bg-noticebg border border-blue-100 rounded-2xl p-3.5 space-y-2">
        <div className="text-[11px] font-bold text-content-main">Password must contain:</div>
        <div className="grid grid-cols-1 gap-1.5 text-xs">
          <div className={`flex items-center gap-2 ${hasMinLength ? 'text-emerald-700 font-medium' : 'text-content-muted'}`}>
            {hasMinLength ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-content-subtle shrink-0" />
            )}
            <span>At least 8 characters</span>
          </div>

          <div className={`flex items-center gap-2 ${hasNumber ? 'text-emerald-700 font-medium' : 'text-content-muted'}`}>
            {hasNumber ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-content-subtle shrink-0" />
            )}
            <span>At least one number (0-9)</span>
          </div>

          <div className={`flex items-center gap-2 ${hasSpecialChar ? 'text-emerald-700 font-medium' : 'text-content-muted'}`}>
            {hasSpecialChar ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-content-subtle shrink-0" />
            )}
            <span>At least one special character (!@#$%^&*)</span>
          </div>

          <div className={`flex items-center gap-2 ${passwordsMatch ? 'text-emerald-700 font-medium' : 'text-content-muted'}`}>
            {passwordsMatch ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-content-subtle shrink-0" />
            )}
            <span>Passwords match</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full mt-2 py-2.5 px-4 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Activating account...</span>
          </>
        ) : (
          <>
            <span>Set Password & Activate</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Back to Login Link */}
      <div className="pt-2 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-content-muted hover:text-content-main transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Already activated? Sign in</span>
        </Link>
      </div>
    </form>
  );
};
