import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, ArrowLeft, ArrowRight, Loader2, RotateCw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface VerifyOtpFormProps {
  email: string;
  onSubmit: (otp: string) => void;
  onResendOtp?: () => void;
  isLoading?: boolean;
  isResending?: boolean;
}

export const VerifyOtpForm: React.FC<VerifyOtpFormProps> = ({
  email,
  onSubmit,
  onResendOtp,
  isLoading = false,
  isResending = false,
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState<number>(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto-focus first digit on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Countdown timer for resend code
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleDigitChange = (index: number, value: string) => {
    const numericValue = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = numericValue;
    setDigits(newDigits);

    // Auto-advance to next input
    if (numericValue && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit if all 6 digits filled
    const fullOtp = newDigits.join('');
    if (fullOtp.length === 6) {
      onSubmit(fullOtp);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      const newDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        newDigits[i] = pasted[i] || '';
      }
      setDigits(newDigits);

      const nextFocusIndex = Math.min(pasted.length, 5);
      inputRefs.current[nextFocusIndex]?.focus();

      if (pasted.length === 6) {
        onSubmit(pasted);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = digits.join('');
    if (fullOtp.length === 6) {
      onSubmit(fullOtp);
    }
  };

  const handleResendClick = () => {
    if (countdown > 0 || isResending) return;
    setCountdown(60);
    if (onResendOtp) {
      onResendOtp();
    }
  };

  const isComplete = digits.every((d) => d !== '');

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      {/* 6-Box Passcode Inputs */}
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => (inputRefs.current[idx] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={idx === 0 ? handlePaste : undefined}
            disabled={isLoading}
            className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-bold rounded-2xl bg-card border transition-all outline-none font-mono ${
              digit
                ? 'border-brand ring-2 ring-brand/10 text-content-main'
                : 'border-divider text-content-body focus:border-brand focus:ring-2 focus:ring-brand/10'
            } disabled:opacity-50`}
          />
        ))}
      </div>

      {/* Countdown & Resend Option */}
      <div className="text-center text-xs text-content-muted space-y-1">
        <div>
          Didn't receive the code?{' '}
          {countdown > 0 ? (
            <span className="font-semibold text-content-main">
              Resend in {String(Math.floor(countdown / 60)).padStart(2, '0')}:
              {String(countdown % 60).padStart(2, '0')}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResendClick}
              disabled={isResending}
              className="font-bold text-brand hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              {isResending ? (
                <RotateCw className="w-3 h-3 animate-spin" />
              ) : null}
              <span>Resend Code</span>
            </button>
          )}
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        type="submit"
        disabled={!isComplete || isLoading}
        className="w-full py-2.5 px-4 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Verifying code...</span>
          </>
        ) : (
          <>
            <span>Verify & Continue</span>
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
          <span>Back to sign in</span>
        </Link>
      </div>
    </form>
  );
};
