import React from 'react';
import { SidebarHeader } from './SidebarHeader';
import { SidebarMenu } from './SidebarMenu';
import { SidebarPromoCard } from './SidebarPromoCard';
import { SidebarUserProfile } from './SidebarUserProfile';
import {
  PRIMARY_MENU_ITEMS,
  MORE_MENU_ITEMS,
  CURRENT_USER,
  SIDEBAR_PROMO,
} from '@/config/menu.config';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-full bg-card rounded-2xl shadow-sm border border-divider flex flex-col justify-between select-none shrink-0 overflow-hidden">
      {/* Top Header */}
      <SidebarHeader />

      {/* Scrollable Menu Area */}
      <SidebarMenu
        primaryItems={PRIMARY_MENU_ITEMS}
        moreItems={MORE_MENU_ITEMS}
      />

      {/* Bottom Promo & Profile Block */}
      <div className="shrink-0 pt-1 bg-card">
        <SidebarPromoCard promo={SIDEBAR_PROMO} />
        <SidebarUserProfile user={CURRENT_USER} />
      </div>
    </aside>
  );
};
