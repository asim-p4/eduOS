export type AdmissionType = 'Regular' | 'Transfer' | 'Scholarship' | 'Special Need';
export type AdmissionSource = 'Walk-in Inquiry' | 'Online Portal' | 'Referral' | 'Social Media' | 'Newspaper';
export type Gender = 'Male' | 'Female' | 'Other';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type PrimaryGuardian = 'Father' | 'Mother' | 'Guardian' | 'Other';
export type SchoolLeavingCertificateStatus = 'Submitted' | 'Pending' | 'Not Applicable';

export interface InitialDocumentItem {
  id: string;
  title: string;
  description: string;
  requirement: 'Required' | 'Optional';
  status: 'Not uploaded' | 'Uploaded' | 'Pending';
}

export type { AdmissionFormValues } from '../utils/admissionValidation.utils';

export interface ServerAdmissionItem {
  _id: string;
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
  previousSchool: string;
  previousClass: string;
  lastResult: string;
  schoolLeavingCertificate: string;
  transportRequired: string;
  siblingInSchool: string;
  siblingStudentId: string;
  preferredSection: string;
  internalAdmissionNote: string;
  totalFees: string;
  anyDiscount: string;
  discountPercentage: string;
  discountReason: string;
  guardianConsentReviewed: boolean;
  sendAcknowledgement: boolean;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdmissionResponse {
  status: string;
  message: string;
  data: ServerAdmissionItem;
}

export interface GetAdmissionsResponse {
  status: string;
  results: number;
  data: ServerAdmissionItem[];
}

export interface ApiErrorResponse {
  status: string;
  message: string;
  errors?: Record<string, string[]>;
}
