import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  BookOpen,
  FileText,
  School,
  Wallet,
  Sliders,
  Settings,
  ShieldCheck,
  BarChart3,
  Bell,
  HelpCircle,
} from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { UserProfile, SidebarPromoData } from '@/types/sidebar';

export const PRIMARY_MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    id: 'students',
    label: 'Students',
    path: '/students',
    icon: Users,
  },
  {
    id: 'staff',
    label: 'Staff',
    path: '/staff',
    icon: Briefcase,
  },
  {
    id: 'attendance',
    label: 'Attendance',
    path: '/attendance',
    icon: Calendar,
  },
  {
    id: 'academics',
    label: 'Academics',
    path: '/academics',
    icon: BookOpen,
  },
  {
    id: 'admissions',
    label: 'Admissions',
    path: '/admissions',
    icon: FileText,
  },
  {
    id: 'classes',
    label: 'Classes',
    path: '/classes',
    icon: School,
  },
  {
    id: 'finance',
    label: 'Finance',
    path: '/finance',
    icon: Wallet,
  },
  {
    id: 'operations',
    label: 'Operations',
    path: '/operations',
    icon: Sliders,
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
];

export const MORE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'roles',
    label: 'Roles & Permissions',
    path: '/roles',
    icon: ShieldCheck,
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    path: '/reports',
    icon: BarChart3,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    path: '/notifications',
    icon: Bell,
  },
  {
    id: 'help',
    label: 'Help & Support',
    path: '/help',
    icon: HelpCircle,
  },
];

export const CURRENT_USER: UserProfile = {
  name: 'Tyler Max',
  role: 'Owner – Director',
  avatarUrl: './src/assets/images/avatar.jpg',
};

export const SIDEBAR_PROMO: SidebarPromoData = {
  title: 'Admissions Open',
  subtitle: 'AY 2026–27',
  description: '28 students enrolled this month, 8 applications pending review.',
  buttonText: 'Review Applications',
  buttonLink: '/admissions',
  imageUrl: './src/assets/images/promo.jpg',
};
