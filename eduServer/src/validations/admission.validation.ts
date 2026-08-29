import { z } from "zod";

export const CNIC_BFORM_REGEX = /^\d{5}-\d{7}-\d{1}$/;
export const ACADEMIC_YEAR_REGEX = /^\d{4}-(\d{2}|\d{4})$/;
export const PHONE_REGEX = /^(\+92|0)?\s?3\d{2}[\s-]?\d{7}$|^\+?[0-9]{10,15}$/;

// Strict validator for date strings (DD / MM / YYYY, DD/MM/YYYY, or YYYY-MM-DD)
export const isValidDateString = (val: string): boolean => {
  if (!val || typeof val !== "string") return false;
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

// Validates phone number cleanly (removes spaces/dashes before regex test)
export const isValidPhoneNumber = (val: string): boolean => {
  if (!val) return true;
  const cleaned = val.replace(/[\s-]/g, "");
  return PHONE_REGEX.test(cleaned);
};

export const createAdmissionSchema = z.object({
  body: z.object({
    // 1. Application Setup
    applicationId: z
      .string({ required_error: "Application ID is required" })
      .trim()
      .min(1, "Application ID cannot be empty"),
    applicationDate: z
      .string({ required_error: "Application date is required" })
      .trim()
      .refine(isValidDateString, {
        message: "Invalid application date. Must be a valid date formatted as DD / MM / YYYY with a 4-digit year",
      }),
    linkExistingInquiry: z.string().trim().optional().default(""),
    academicYear: z
      .string({ required_error: "Academic year is required" })
      .trim()
      .regex(
        ACADEMIC_YEAR_REGEX,
        "Invalid academic year format. Must be YYYY-YY (e.g. 2026-27) or YYYY-YYYY (e.g. 2026-2027)"
      ),
    campus: z
      .string({ required_error: "Campus is required" })
      .trim()
      .min(1, "Campus cannot be empty"),
    appliedGrade: z
      .string({ required_error: "Applied grade is required" })
      .trim()
      .min(1, "Applied grade cannot be empty"),
    admissionType: z
      .string({ required_error: "Admission type is required" })
      .trim()
      .min(1, "Admission type cannot be empty"),
    admissionSource: z
      .string({ required_error: "Admission source is required" })
      .trim()
      .min(1, "Admission source cannot be empty"),
    assignedTo: z.string().trim().optional().default(""),
    admissionCategory: z.string().trim().optional().default("Regular"),

    // 2. Student Information
    fullName: z
      .string({ required_error: "Student full name is required" })
      .trim()
      .min(2, "Student full name must be at least 2 characters")
      .max(70, "Student full name cannot exceed 70 characters"),
    gender: z
      .string({ required_error: "Gender is required" })
      .trim()
      .min(1, "Gender is required")
      .refine((val) => ["Male", "Female", "Other"].includes(val), {
        message: "Invalid gender. Must be 'Male', 'Female', or 'Other'",
      }),
    dateOfBirth: z
      .string({ required_error: "Date of birth is required" })
      .trim()
      .refine(isValidDateString, {
        message: "Invalid date of birth. Must be a valid date formatted as DD / MM / YYYY with a 4-digit year",
      }),
    bFormNo: z
      .string({ required_error: "B-Form / CRC number is required" })
      .trim()
      .regex(
        CNIC_BFORM_REGEX,
        "Invalid B-Form number. Format must be XXXXX-XXXXXXX-X (13 digits)"
      ),
    mobileNumber: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((val) => val === "" || isValidPhoneNumber(val), {
        message: "Invalid student mobile number format (e.g. +92 300 1234567 or 03001234567)",
      }),
    bloodGroup: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((val) => val === "" || ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].includes(val), {
        message: "Invalid blood group",
      }),
    city: z
      .string({ required_error: "City is required" })
      .trim()
      .min(1, "City cannot be empty"),
    nationality: z
      .string({ required_error: "Nationality is required" })
      .trim()
      .min(1, "Nationality cannot be empty"),
    studentEmail: z
      .string({ required_error: "Student email is required" })
      .trim()
      .email("Invalid student email address"),
    studentRole: z
      .string({ required_error: "Student role is required" })
      .trim()
      .min(1, "Student role cannot be empty"),
    address: z
      .string({ required_error: "Address is required" })
      .trim()
      .min(5, "Address must be at least 5 characters"),
    specialSupportRequired: z.boolean().optional().default(false),
    studentPhoto: z.string().trim().optional().default(""),

    // 3. Guardian & Contact
    fatherName: z
      .string({ required_error: "Father name is required" })
      .trim()
      .min(2, "Father name must be at least 2 characters")
      .max(70, "Father name cannot exceed 70 characters"),
    motherName: z.string().trim().optional().default(""),
    primaryGuardian: z
      .string({ required_error: "Primary guardian is required" })
      .trim()
      .min(1, "Primary guardian cannot be empty"),
    relation: z
      .string({ required_error: "Relation is required" })
      .trim()
      .min(1, "Relation cannot be empty"),
    guardianMobile: z
      .string({ required_error: "Guardian mobile number is required" })
      .trim()
      .min(1, "Guardian mobile number cannot be empty")
      .refine(isValidPhoneNumber, {
        message: "Invalid guardian mobile number. Must be a valid phone number (e.g. +92 300 1234567 or 03001234567)",
      }),
    emailAddress: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: "Invalid guardian email address",
      }),
    occupation: z.string().trim().optional().default(""),
    guardianCnic: z
      .string({ required_error: "Guardian CNIC is required" })
      .trim()
      .regex(
        CNIC_BFORM_REGEX,
        "Invalid Guardian CNIC. Format must be XXXXX-XXXXXXX-X (13 digits)"
      ),
    guardianAddress: z.string().trim().optional().default(""),
    sameAddressAsStudent: z.boolean().optional().default(true),

    // 4. Previous Education & Needs
    previousSchool: z.string().trim().optional().default(""),
    previousClass: z.string().trim().optional().default(""),
    lastResult: z.string().trim().optional().default(""),
    schoolLeavingCertificate: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((val) => val === "" || ["Submitted", "Pending", "Not Applicable"].includes(val), {
        message: "Invalid SLC status",
      }),
    transportRequired: z
      .string()
      .trim()
      .optional()
      .default("No")
      .refine((val) => ["Yes", "No"].includes(val), {
        message: "Transport required must be 'Yes' or 'No'",
      }),
    siblingInSchool: z
      .string()
      .trim()
      .optional()
      .default("No")
      .refine((val) => ["Yes", "No"].includes(val), {
        message: "Sibling in school must be 'Yes' or 'No'",
      }),
    siblingStudentId: z.string().trim().optional().default(""),
    preferredSection: z.string().trim().optional().default("Assign later"),
    internalAdmissionNote: z.string().trim().optional().default(""),

    // 5. Fees Detail
    totalFees: z
      .string({ required_error: "Total fees is required" })
      .trim()
      .min(1, "Total fees cannot be empty")
      .regex(/^[\d,]+(\.\d{1,2})?$/, "Total fees must be a valid numeric amount (e.g. 50000 or 50,000)"),
    anyDiscount: z
      .string()
      .trim()
      .optional()
      .default("Yes")
      .refine((val) => ["Yes", "No"].includes(val), {
        message: "Any discount must be 'Yes' or 'No'",
      }),
    discountPercentage: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine(
        (val) => val === "" || (/^\d+$/.test(val) && Number(val) >= 0 && Number(val) <= 100),
        { message: "Discount percentage must be a number between 0 and 100" }
      ),
    discountReason: z.string().trim().optional().default(""),

    // 6. Application Confirmation
    guardianConsentReviewed: z.boolean().refine((val) => val === true, {
      message: "You must review and obtain guardian consent",
    }),
    sendAcknowledgement: z.boolean().refine((val) => val === true, {
      message: "You must enable sending application acknowledgement",
    }),
  }),
});

export type CreateAdmissionInput = z.infer<typeof createAdmissionSchema>["body"];
