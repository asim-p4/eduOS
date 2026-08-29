import React from "react";
import { GraduationCap } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <div className="min-h-screen w-full bg-app flex items-center justify-center p-4 font-sans antialiased">
      <div className="w-full max-w-[440px] bg-card border border-divider rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        {/* Brand Logo & Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-content-main tracking-tight">
              EduOS
            </span>
          </div>

          <div>
            <h1 className="text-xl font-bold text-content-main tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-content-subtle mt-0.5 font-normal">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div>{children}</div>
      </div>
    </div>
  );
};
