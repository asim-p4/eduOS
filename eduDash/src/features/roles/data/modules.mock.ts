import { ModulePermission } from '../types/roles';

export const DEPARTMENTS_LIST = [
  'Academic Coordinator Dashboard',
  'Principal Dashboard',
  'Teacher Dashboard',
  'Finance Dashboard',
  'Exam Controller Dashboard',
  'Admissions Dashboard',
  'Staff Dashboard',
];

export const INITIAL_MODULES_PERMISSIONS: ModulePermission[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    actions: { view: true, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'students',
    name: 'Students',
    actions: { view: true, create: false, edit: true, delete: false, manage: false },
  },
  {
    id: 'admissions',
    name: 'Admissions',
    actions: { view: true, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'classes-sections',
    name: 'Classes & Sections',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'staff',
    name: 'Staff',
    actions: { view: true, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'attendance',
    name: 'Attendance',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'timetable',
    name: 'Timetable',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'subjects-curriculum',
    name: 'Subjects & Curriculum',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'homework-assignments',
    name: 'Homework & Assignments',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'exams-results',
    name: 'Exams & Results',
    actions: { view: true, create: true, edit: true, delete: false, manage: true },
  },
  {
    id: 'fees-finance',
    name: 'Fees & Finance',
    actions: { view: false, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'payroll',
    name: 'Payroll',
    actions: { view: false, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'events-calendar',
    name: 'Events & Calendar',
    actions: { view: true, create: true, edit: true, delete: false, manage: false },
  },
  {
    id: 'communication-notices',
    name: 'Communication & Notices',
    actions: { view: true, create: true, edit: true, delete: false, manage: false },
  },
  {
    id: 'reports-analytics',
    name: 'Reports & Analytics',
    actions: { view: true, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'roles-permissions',
    name: 'Roles & Permissions',
    actions: { view: false, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'settings',
    name: 'Settings',
    actions: { view: false, create: false, edit: false, delete: false, manage: false },
  },
  {
    id: 'audit-logs',
    name: 'Audit Logs',
    actions: { view: false, create: false, edit: false, delete: false, manage: false },
  },
];
