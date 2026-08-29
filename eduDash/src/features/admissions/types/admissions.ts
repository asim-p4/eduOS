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
