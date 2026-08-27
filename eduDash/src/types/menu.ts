import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  path?: string;
  icon: LucideIcon;
  badge?: string | number;
  isAction?: boolean;
}
