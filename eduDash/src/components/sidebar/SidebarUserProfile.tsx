import React from 'react';
import { ChevronDown } from 'lucide-react';
import { UserProfile } from '@/types/sidebar';

interface SidebarUserProfileProps {
  user: UserProfile;
}

export const SidebarUserProfile: React.FC<SidebarUserProfileProps> = ({ user }) => {
  return (
    <div className="px-4 pb-3 pt-1">
      {/* Standalone divider line with custom margin */}
      <div className="h-px bg-divider mx-2 mb-2" />

      <button
        type="button"
        className="w-full flex items-center justify-between rounded-xl hover:bg-hoverbg transition-colors text-left group outline-none focus:outline-none border-0"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-content-main truncate leading-tight">
              {user.name}
            </p>
            <p className="text-xs font-medium text-content-subtle truncate leading-tight">
              {user.role}
            </p>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-content-subtle group-hover:text-content-muted transition-colors shrink-0" />
      </button>
    </div>
  );
};
