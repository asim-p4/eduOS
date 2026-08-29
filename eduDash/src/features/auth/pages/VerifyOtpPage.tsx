import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { VerifyOtpForm } from '../components/VerifyOtpForm';

export const VerifyOtpPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = (location.state as { email?: string })?.email || 'admin@eduos.com';

  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleOtpSubmit = (otp: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    console.log('🔒 Verifying 6-digit OTP:', { email, otp });

    // Mock transition to dashboard for UI testing
    setTimeout(() => {
      setIsLoading(false);
      navigate('/admissions');
    }, 700);
  };

  const handleResendOtp = () => {
    setIsResending(true);
    console.log('🔄 Requesting new OTP for:', email);
    setTimeout(() => {
      setIsResending(false);
    }, 800);
  };

  return (
    <AuthLayout
      title="Two-step verification"
      subtitle={`We sent a 6-digit code to ${email}`}
    >
      {/* Optional Error Alert Banner */}
      {errorMessage && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
          {errorMessage}
        </div>
      )}

      <VerifyOtpForm
        email={email}
        onSubmit={handleOtpSubmit}
        onResendOtp={handleResendOtp}
        isLoading={isLoading}
        isResending={isResending}
      />
    </AuthLayout>
  );
};
