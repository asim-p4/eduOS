import mongoose, { Document, Schema } from "mongoose";

export interface IAdmission extends Document {
  // 1. Application Setup
  applicationId: string;
  applicationDate: string;
  linkExistingInquiry: string;
  academicYear: string;
  campus: string;
  appliedGrade: string;
  admissionType: string;
  admissionSource: string;
  assignedTo: string;
  admissionCategory: string;

  // 2. Student Information
  fullName: string;
  gender: string;
  dateOfBirth: string;
  bFormNo: string;
  mobileNumber: string;
  bloodGroup: string;
  city: string;
  nationality: string;
  studentEmail: string;
  studentRole: string;
  address: string;
  specialSupportRequired: boolean;
  studentPhoto?: string;

  // 3. Guardian & Contact
  fatherName: string;
  motherName: string;
  primaryGuardian: string;
  relation: string;
  guardianMobile: string;
  emailAddress: string;
  occupation: string;
  guardianCnic: string;
  guardianAddress: string;
  sameAddressAsStudent: boolean;

  // 4. Previous Education & Needs
  previousSchool: string;
  previousClass: string;
  lastResult: string;
  schoolLeavingCertificate: string;
  transportRequired: string;
  siblingInSchool: string;
  siblingStudentId: string;
  preferredSection: string;
  internalAdmissionNote: string;

  // 5. Fees Detail
  totalFees: string;
  anyDiscount: string;
  discountPercentage: string;
  discountReason: string;

  // 6. Application Confirmation
  guardianConsentReviewed: boolean;
  sendAcknowledgement: boolean;

  // Status & Timestamps
  status: "Pending" | "Under Review" | "Approved" | "Rejected";
  createdAt: Date;
  updatedAt: Date;
}

const admissionSchema = new Schema<IAdmission>(
  {
    // 1. Application Setup
    applicationId: {
      type: String,
      required: [true, "Application ID is required"],
      unique: true,
      trim: true,
    },
    applicationDate: {
      type: String,
      required: [true, "Application date is required"],
      trim: true,
    },
    linkExistingInquiry: {
      type: String,
      trim: true,
      default: "",
    },
    academicYear: {
      type: String,
      required: [true, "Academic year is required"],
      trim: true,
    },
    campus: {
      type: String,
      required: [true, "Campus is required"],
      trim: true,
    },
    appliedGrade: {
      type: String,
      required: [true, "Applied grade is required"],
      trim: true,
    },
    admissionType: {
      type: String,
      required: [true, "Admission type is required"],
      trim: true,
      default: "Regular",
    },
    admissionSource: {
      type: String,
      required: [true, "Admission source is required"],
      trim: true,
      default: "Walk-in Inquiry",
    },
    assignedTo: {
      type: String,
      trim: true,
      default: "",
    },
    admissionCategory: {
      type: String,
      trim: true,
      default: "Regular",
    },

    // 2. Student Information
    fullName: {
      type: String,
      required: [true, "Student full name is required"],
      trim: true,
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      trim: true,
    },
    dateOfBirth: {
      type: String,
      required: [true, "Date of birth is required"],
      trim: true,
    },
    bFormNo: {
      type: String,
      required: [true, "B-Form / CRC number is required"],
      trim: true,
    },
    mobileNumber: {
      type: String,
      trim: true,
      default: "",
    },
    bloodGroup: {
      type: String,
      trim: true,
      default: "",
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    nationality: {
      type: String,
      required: [true, "Nationality is required"],
      trim: true,
      default: "Pakistan",
    },
    studentEmail: {
      type: String,
      required: [true, "Student email is required"],
      trim: true,
    },
    studentRole: {
      type: String,
      required: [true, "Student role is required"],
      trim: true,
      default: "Student",
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },
    specialSupportRequired: {
      type: Boolean,
      default: false,
    },
    studentPhoto: {
      type: String,
      trim: true,
      default: "",
    },

    // 3. Guardian & Contact
    fatherName: {
      type: String,
      required: [true, "Father name is required"],
      trim: true,
    },
    motherName: {
      type: String,
      trim: true,
      default: "",
    },
    primaryGuardian: {
      type: String,
      required: [true, "Primary guardian is required"],
      trim: true,
      default: "Father",
    },
    relation: {
      type: String,
      required: [true, "Relation is required"],
      trim: true,
      default: "Father",
    },
    guardianMobile: {
      type: String,
      required: [true, "Guardian mobile number is required"],
      trim: true,
    },
    emailAddress: {
      type: String,
      trim: true,
      default: "",
    },
    occupation: {
      type: String,
      trim: true,
      default: "",
    },
    guardianCnic: {
      type: String,
      required: [true, "Guardian CNIC is required"],
      trim: true,
    },
    guardianAddress: {
      type: String,
      trim: true,
      default: "",
    },
    sameAddressAsStudent: {
      type: Boolean,
      default: true,
    },

    // 4. Previous Education & Needs
    previousSchool: {
      type: String,
      trim: true,
      default: "",
    },
    previousClass: {
      type: String,
      trim: true,
      default: "",
    },
    lastResult: {
      type: String,
      trim: true,
      default: "",
    },
    schoolLeavingCertificate: {
      type: String,
      trim: true,
      default: "",
    },
    transportRequired: {
      type: String,
      trim: true,
      default: "No",
    },
    siblingInSchool: {
      type: String,
      trim: true,
      default: "No",
    },
    siblingStudentId: {
      type: String,
      trim: true,
      default: "",
    },
    preferredSection: {
      type: String,
      trim: true,
      default: "Assign later",
    },
    internalAdmissionNote: {
      type: String,
      trim: true,
      default: "",
    },

    // 5. Fees Detail
    totalFees: {
      type: String,
      required: [true, "Total fees is required"],
      trim: true,
    },
    anyDiscount: {
      type: String,
      trim: true,
      default: "Yes",
    },
    discountPercentage: {
      type: String,
      trim: true,
      default: "",
    },
    discountReason: {
      type: String,
      trim: true,
      default: "",
    },

    // 6. Application Confirmation
    guardianConsentReviewed: {
      type: Boolean,
      required: true,
      default: true,
    },
    sendAcknowledgement: {
      type: Boolean,
      required: true,
      default: true,
    },

    // Status
    status: {
      type: String,
      enum: ["Pending", "Under Review", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Helpful index for checking duplicates efficiently
admissionSchema.index({ bFormNo: 1, academicYear: 1 });
admissionSchema.index({ guardianMobile: 1 });

export const Admission = mongoose.model<IAdmission>("Admission", admissionSchema);
