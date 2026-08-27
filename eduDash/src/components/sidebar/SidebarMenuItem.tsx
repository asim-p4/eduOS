import React from 'react';
import { NavLink } from 'react-router-dom';
import { MenuItem } from '@/types/menu';

interface SidebarMenuItemProps {
  item: MenuItem;
  onClick?: () => void;
}

export const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({ item, onClick }) => {
  const Icon = item.icon;

  if (item.isAction || !item.path) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-content-muted hover:text-content-body hover:bg-hoverbg transition-all duration-150 group text-left outline-none focus:outline-none border-0"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-4.5 h-4.5 stroke-2 text-content-icon group-hover:text-content-muted transition-colors" />
          <span>{item.label}</span>
        </div>
      </button>
    );
  }

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group outline-none focus:outline-none border-0 ${
          isActive
            ? 'bg-brand-bg text-brand font-semibold'
            : 'text-content-muted hover:text-content-body hover:bg-hoverbg'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <div className="flex items-center gap-3">
            <Icon
              className={`w-4.5 h-4.5 stroke-2 transition-colors ${
                isActive ? 'text-brand' : 'text-content-icon group-hover:text-content-muted'
              }`}
            />
            <span>{item.label}</span>
          </div>
          {item.badge && (
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-brand-bg text-brand">
              {item.badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
};
