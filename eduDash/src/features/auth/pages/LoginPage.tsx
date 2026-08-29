import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { LoginForm } from '../components/LoginForm';
import { LoginSchemaType } from '../utils/authValidation.utils';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLoginSubmit = (data: LoginSchemaType) => {
    setIsLoading(true);
    setErrorMessage(null);
    console.log('🔑 Login credentials submitted:', data);

    // Mock transition to OTP verification page for UI testing
    setTimeout(() => {
      setIsLoading(false);
      navigate('/verify-otp', { state: { email: data.email } });
    }, 600);
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Enter your email and password to access your dashboard"
    >
      {/* Optional Error Alert Banner */}
      {errorMessage && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
          {errorMessage}
        </div>
      )}

      <LoginForm onSubmit={handleLoginSubmit} isLoading={isLoading} />
    </AuthLayout>
  );
};
