import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface RolesPaginationProps {
  currentCount: number;
  totalCount: number;
  canPreviousPage?: boolean;
  canNextPage?: boolean;
  onPreviousPage?: () => void;
  onNextPage?: () => void;
}

export const RolesPagination: React.FC<RolesPaginationProps> = ({
  currentCount,
  totalCount,
  canPreviousPage = false,
  canNextPage = false,
  onPreviousPage,
  onNextPage,
}) => {
  return (
    <div className="flex items-center justify-between pt-4 border-t border-divider text-xs text-content-subtle">
      {/* Count text */}
      <div>
        Showing {currentCount} of {totalCount} roles
      </div>

      {/* Interactive TanStack Pagination buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!canPreviousPage}
          onClick={onPreviousPage}
          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-divider text-xs transition-colors outline-none focus:outline-none ${
            canPreviousPage
              ? 'text-content-body bg-card hover:bg-hoverbg cursor-pointer'
              : 'text-content-subtle bg-card opacity-50 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          disabled={!canNextPage}
          onClick={onNextPage}
          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-divider text-xs transition-colors outline-none focus:outline-none ${
            canNextPage
              ? 'text-content-body bg-card hover:bg-hoverbg cursor-pointer'
              : 'text-content-subtle bg-card opacity-50 cursor-not-allowed'
          }`}
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
