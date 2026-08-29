import { z } from 'zod';

export const generateApplicationId = (): string => {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // Generates dynamic 3 random uppercase letters (e.g. APP, ADM, EDU, XYZ)
  const prefix = Array.from({ length: 3 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join('');
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${randomNum}`;
};

// Strict Pakistani CNIC / B-Form Regex: 5 digits - 7 digits - 1 digit
export const CNIC_BFORM_REGEX = /^\d{5}-\d{7}-\d{1}$/;

// Strict Academic Year Regex: YYYY-YY (e.g. 2026-27) or YYYY-YYYY (e.g. 2026-2027)
export const ACADEMIC_YEAR_REGEX = /^\d{4}-(\d{2}|\d{4})$/;

// Phone Regex (allows Pakistani / international standard 10-15 digits)
export const PHONE_REGEX = /^(\+92|0)?\s?3\d{2}[\s-]?\d{7}$|^\+?[0-9]{10,15}$/;

// Formatter utility: auto-inserts hyphens while typing and strips non-numeric characters
export const formatCnicString = (value: string): string => {
  const digitsOnly = value.replace(/\D/g, '').slice(0, 13);
  if (digitsOnly.length <= 5) {
    return digitsOnly;
  }
  if (digitsOnly.length <= 12) {
    return `${digitsOnly.slice(0, 5)}-${digitsOnly.slice(5)}`;
  }
  return `${digitsOnly.slice(0, 5)}-${digitsOnly.slice(5, 12)}-${digitsOnly.slice(12, 13)}`;
};

// Strict date validation function: ensures valid calendar date & 4-digit year
export const isValidDateString = (val: string): boolean => {
  if (!val || typeof val !== 'string') return false;
  const cleaned = val.trim();

  // Pattern 1: DD / MM / YYYY or DD/MM/YYYY
  const slashMatch = cleaned.match(/^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/);
  if (slashMatch) {
    const day = parseInt(slashMatch[1], 10);
    const month = parseInt(slashMatch[2], 10);
    const year = parseInt(slashMatch[3], 10);

    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }

    const d = new Date(year, month - 1, day);
    return (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    );
  }

  // Pattern 2: YYYY-MM-DD
  const isoMatch = cleaned.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    const day = parseInt(isoMatch[3], 10);

    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }

    const d = new Date(year, month - 1, day);
    return (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    );
  }

  return false;
};

// Validates phone number cleanly
export const isValidPhoneNumber = (val: string): boolean => {
  if (!val) return true;
  const cleaned = val.replace(/[\s-]/g, '');
  return PHONE_REGEX.test(cleaned);
};

export const admissionSchema = z.object({
  // 1. Application Setup
  applicationId: z.string(),
  applicationDate: z
    .string()
    .trim()
    .min(1, 'Application date is required')
    .refine(isValidDateString, {
      message: 'Invalid application date. Must be a valid date with a 4-digit year (DD / MM / YYYY)',
    }),
  linkExistingInquiry: z.string(),
  academicYear: z
    .string()
    .trim()
    .min(1, 'Academic year is required')
    .regex(
      ACADEMIC_YEAR_REGEX,
      'Invalid academic year format. Must be YYYY-YY (e.g. 2026-27) or YYYY-YYYY (e.g. 2026-2027)'
    ),
  campus: z.string().trim().min(1, 'Campus is required'),
  appliedGrade: z.string().trim().min(1, 'Applied grade is required'),
  admissionType: z.string().trim().min(1, 'Admission type is required'),
  admissionSource: z.string().trim().min(1, 'Admission source is required'),
  assignedTo: z.string(),
  admissionCategory: z.string(),

  // 2. Student Information
  fullName: z
    .string()
    .trim()
    .min(2, 'Student full name is required')
    .max(70, 'Student full name cannot exceed 70 characters'),
  gender: z.string().trim().min(1, 'Gender is required').refine(
    (val) => ['Male', 'Female', 'Other'].includes(val),
    { message: "Gender must be 'Male', 'Female', or 'Other'" }
  ),
  dateOfBirth: z
    .string()
    .trim()
    .min(1, 'Date of birth is required')
    .refine(isValidDateString, {
      message: 'Invalid date of birth. Must be a valid date with a 4-digit year (DD / MM / YYYY)',
    }),
  bFormNo: z
    .string()
    .trim()
    .regex(
      CNIC_BFORM_REGEX,
      'Invalid B-Form number. Format must be XXXXX-XXXXXXX-X (13 digits)'
    ),
  mobileNumber: z
    .string()
    .trim()
    .refine((val) => val === '' || isValidPhoneNumber(val), {
      message: 'Invalid mobile number format (e.g. +92 300 1234567 or 03001234567)',
    }),
  bloodGroup: z.string(),
  city: z.string().trim().min(1, 'City is required'),
  nationality: z.string().trim().min(1, 'Nationality is required'),
  studentEmail: z
    .string()
    .trim()
    .min(1, 'Student email is required')
    .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Invalid email address',
    }),
  studentRole: z.string().trim().min(1, 'Role is required'),
  address: z.string().trim().min(5, 'Address is required'),
  specialSupportRequired: z.boolean(),

  // 3. Guardian & Contact
  fatherName: z
    .string()
    .trim()
    .min(2, 'Father name is required')
    .max(70, 'Father name cannot exceed 70 characters'),
  motherName: z.string(),
  primaryGuardian: z.string().trim().min(1, 'Primary guardian is required'),
  relation: z.string().trim().min(1, 'Relation is required'),
  guardianMobile: z
    .string()
    .trim()
    .min(1, 'Guardian mobile number is required')
    .refine(isValidPhoneNumber, {
      message: 'Invalid guardian mobile number (e.g. +92 300 1234567 or 03001234567)',
    }),
  emailAddress: z.string().trim().refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: 'Invalid email address',
  }),
  occupation: z.string(),
  guardianCnic: z
    .string()
    .trim()
    .regex(
      CNIC_BFORM_REGEX,
      'Invalid Guardian CNIC. Format must be XXXXX-XXXXXXX-X (13 digits)'
    ),
  guardianAddress: z.string(),
  sameAddressAsStudent: z.boolean(),

  // 4. Previous Education & Needs
  previousSchool: z.string(),
  previousClass: z.string(),
  lastResult: z.string(),
  schoolLeavingCertificate: z.string(),
  transportRequired: z.string(),
  siblingInSchool: z.string(),
  siblingStudentId: z.string(),
  preferredSection: z.string(),
  internalAdmissionNote: z.string(),

  // 5. Fees Detail
  totalFees: z
    .string()
    .trim()
    .min(1, 'Total fees is required')
    .regex(/^[\d,]+(\.\d{1,2})?$/, 'Total fees must be a valid amount (e.g. 50000 or 50,000)'),
  anyDiscount: z.string(),
  discountPercentage: z
    .string()
    .trim()
    .refine(
      (val) => val === '' || (/^\d+$/.test(val) && Number(val) >= 0 && Number(val) <= 100),
      { message: 'Discount percentage must be a number between 0 and 100' }
    ),
  discountReason: z.string(),

  // 6. Application Confirmation (Both must be true)
  guardianConsentReviewed: z.boolean().refine((val) => val === true, {
    message: 'You must review and obtain guardian consent',
  }),
  sendAcknowledgement: z.boolean().refine((val) => val === true, {
    message: 'You must enable sending application acknowledgement',
  }),
});

export type AdmissionFormValues = z.infer<typeof admissionSchema>;
