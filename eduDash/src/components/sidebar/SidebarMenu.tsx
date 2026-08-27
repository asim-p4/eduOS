import React, { useState } from 'react';
import { MoreHorizontal, ChevronUp } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { SidebarMenuItem } from './SidebarMenuItem';

interface SidebarMenuProps {
  primaryItems: MenuItem[];
  moreItems: MenuItem[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ primaryItems, moreItems }) => {
  const [showMore, setShowMore] = useState<boolean>(false);

  return (
    <nav className="flex-1 min-h-0 px-4 space-y-0.5 overflow-y-auto sidebar-scroll">
      {/* Primary Menu Items */}
      {primaryItems.map((item) => (
        <SidebarMenuItem key={item.id} item={item} />
      ))}

      {showMore && (
        <>
          {moreItems.map((item) => (
            <SidebarMenuItem key={item.id} item={item} />
          ))}
        </>
      )}

      {/* More / Show Less Toggle Button */}
      <SidebarMenuItem
        item={{
          id: 'more-toggle',
          label: showMore ? 'Show Less' : 'More',
          icon: showMore ? ChevronUp : MoreHorizontal,
          isAction: true,
        }}
        onClick={() => setShowMore((prev) => !prev)}
      />
    </nav>
  );
};
