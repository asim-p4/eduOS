import React from 'react';

interface RolesHeaderProps {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export const RolesHeader: React.FC<RolesHeaderProps> = ({
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-2xl font-bold text-content-main tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-content-muted mt-1">
          {subtitle}
        </p>
      </div>

      {/* Dynamic Right Content / Actions */}
      {children && (
        <div className="flex items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
};
