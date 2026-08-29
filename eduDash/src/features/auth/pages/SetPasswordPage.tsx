import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { SetPasswordForm } from '../components/SetPasswordForm';
import { SetPasswordSchemaType } from '../utils/authValidation.utils';

export const SetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || 'demo-activation-token';

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSetPasswordSubmit = (data: SetPasswordSchemaType) => {
    setIsLoading(true);
    setErrorMessage(null);
    console.log('🔐 Setting password & activating account:', data);

    // Mock transition to login page for UI testing
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 800);
  };

  return (
    <AuthLayout
      title="Create your password"
      subtitle="Set a secure password to activate your account"
    >
      {/* Optional Error Alert Banner */}
      {errorMessage && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
          {errorMessage}
        </div>
      )}

      <SetPasswordForm
        token={token}
        onSubmit={handleSetPasswordSubmit}
        isLoading={isLoading}
      />
    </AuthLayout>
  );
};
