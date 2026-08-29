export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface VerifyOtpFormValues {
  email: string;
  otp: string;
}

export interface SetPasswordFormValues {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthUser {
  id: string;
  name?: string;
  email: string;
  role: 'Admin' | 'Student';
  status: string;
}
