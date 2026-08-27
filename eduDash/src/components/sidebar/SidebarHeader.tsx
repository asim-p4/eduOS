import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SidebarHeader: React.FC = () => {
  return (
    <div className="px-6 pt-6 pb-5">
      <Link to="/" className="inline-flex items-center gap-2.5 group">
        <div className="w-8 h-8 rounded-lg bg-brand-bg text-brand flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-brand stroke-2" />
        </div>
        <span className="text-lg font-bold tracking-tight text-content-main">
          EduOS
        </span>
      </Link>
    </div>
  );
};
