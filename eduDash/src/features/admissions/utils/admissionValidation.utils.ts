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

export const admissionSchema = z.object({
  // 1. Application Setup
  applicationId: z.string(),
  applicationDate: z.string().trim().min(1, 'Application date is required'),
  linkExistingInquiry: z.string(),
  academicYear: z.string().trim().min(1, 'Academic year is required'),
  campus: z.string().trim().min(1, 'Campus is required'),
  appliedGrade: z.string().trim().min(1, 'Applied grade is required'),
  admissionType: z.string().trim().min(1, 'Admission type is required'),
  admissionSource: z.string().trim().min(1, 'Admission source is required'),
  assignedTo: z.string(),
  admissionCategory: z.string(),

  // 2. Student Information
  fullName: z.string().trim().min(2, 'Student full name is required'),
  gender: z.string().trim().min(1, 'Gender is required'),
  dateOfBirth: z.string().trim().min(1, 'Date of birth is required'),
  bFormNo: z
    .string()
    .trim()
    .regex(
      CNIC_BFORM_REGEX,
      'Invalid B-Form number. Format must be XXXXX-XXXXXXX-X (13 digits)'
    ),
  mobileNumber: z.string(),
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
  fatherName: z.string().trim().min(2, 'Father name is required'),
  motherName: z.string(),
  primaryGuardian: z.string().trim().min(1, 'Primary guardian is required'),
  relation: z.string().trim().min(1, 'Relation is required'),
  guardianMobile: z.string().trim().min(7, 'Guardian mobile number is required'),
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
  totalFees: z.string().trim().min(1, 'Total fees is required'),
  anyDiscount: z.string(),
  discountPercentage: z.string(),
  discountReason: z.string(),

  // 6. Application Confirmation
  guardianConsentReviewed: z.boolean(),
  sendAcknowledgement: z.boolean(),
});

export type AdmissionFormValues = z.infer<typeof admissionSchema>;
