import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import {
  AdmissionFormValues,
  admissionSchema,
  generateApplicationId,
} from '../utils/admissionValidation.utils';
import { useCreateAdmission } from '../hooks/useCreateAdmission';
import { ApplicationSetupCard } from './ApplicationSetupCard';
import { StudentInfoCard } from './StudentInfoCard';
import { GuardianContactCard } from './GuardianContactCard';
import { PreviousEducationCard } from './PreviousEducationCard';
import { FeesDetailCard } from './FeesDetailCard';
import { InitialDocumentsCard } from './InitialDocumentsCard';
import { ApplicationConfirmationCard } from './ApplicationConfirmationCard';

// Helper function returning the clean initial state for the entire form
const getInitialDefaultValues = (): AdmissionFormValues => ({
  applicationId: generateApplicationId(),
  applicationDate: '16 / 08 / 2026',
  linkExistingInquiry: '',
  academicYear: '2026-27',
  campus: '',
  appliedGrade: '',
  admissionType: 'Regular',
  admissionSource: 'Walk-in Inquiry',
  assignedTo: '',
  admissionCategory: 'Regular',
  fullName: '',
  gender: '',
  dateOfBirth: '',
  bFormNo: '',
  mobileNumber: '',
  bloodGroup: '',
  city: '',
  nationality: 'Pakistan',
  studentEmail: '',
  studentRole: 'Student',
  address: '',
  specialSupportRequired: false,
  fatherName: '',
  motherName: '',
  primaryGuardian: 'Father',
  relation: 'Father',
  guardianMobile: '',
  emailAddress: '',
  occupation: '',
  guardianCnic: '',
  guardianAddress: '',
  sameAddressAsStudent: true,
  previousSchool: '',
  previousClass: '',
  lastResult: '',
  schoolLeavingCertificate: '',
  transportRequired: 'No',
  siblingInSchool: 'No',
  siblingStudentId: '',
  preferredSection: 'Assign later',
  internalAdmissionNote: '',
  totalFees: '',
  anyDiscount: 'Yes',
  discountPercentage: '',
  discountReason: '',
  guardianConsentReviewed: true,
  sendAcknowledgement: true,
});

export const AdmissionApplicationForm: React.FC = () => {
  const [formKey, setFormKey] = useState(0);
  const [validationErrorSummary, setValidationErrorSummary] = useState<string | null>(null);

  // TanStack React Query Mutation for creating admission
  const {
    mutate: createAdmission,
    reset: resetMutation,
    isPending,
    error: serverError,
    isSuccess,
    data: createdAdmission,
  } = useCreateAdmission();

  const {
    register,
    control,
    handleSubmit,
    reset,
  } = useForm<AdmissionFormValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: getInitialDefaultValues(),
    mode: 'onTouched',
  });

  const onSubmit = (data: AdmissionFormValues) => {
    // Clear any previous validation errors & reset previous mutation state
    setValidationErrorSummary(null);
    resetMutation();

    createAdmission(data, {
      onSuccess: () => {
        // Reset full form state and remount form cleanly with a brand-new generated ID
        reset(getInitialDefaultValues());
        setFormKey((prev) => prev + 1);

        // Scroll smoothly to top so user sees the success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: () => {
        // Scroll smoothly to top so user sees the server error message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
  };

  const onError = (errors: any) => {
    // Reset previous success banner when a new failed submission happens
    resetMutation();

    const errorKeys = Object.keys(errors);
    const errorCount = errorKeys.length;
    
    // Create an informative summary of failed fields
    const errorNames = errorKeys
      .map((k) => k.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase()))
      .slice(0, 4)
      .join(', ');

    setValidationErrorSummary(
      `Please fix the ${errorCount} required/invalid field(s) below (${errorNames}${errorCount > 4 ? ', and more' : ''}).`
    );

    console.log('❌ Form Validation Failed on Fields:', errors);

    // Scroll to the top error banner smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serverErrorMessage =
    serverError?.response?.data?.message ||
    serverError?.message ||
    null;

  return (
    <div className="space-y-5">
      {/* Top Notice Banner */}
      <div className="bg-noticebg border border-blue-100 rounded-2xl p-4">
        <div className="text-xs font-bold text-brand">New application</div>
        <p className="text-xs text-content-muted mt-0.5">
          Application ID will be generated automatically after save. Duplicate check runs on B-Form / CRC and guardian mobile.
        </p>
      </div>

      {/* Frontend Validation Error Alert Banner */}
      {validationErrorSummary && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in-0 duration-200">
          <XCircle className="w-5 h-5 text-red-600 shrink-0" />
          <div className="flex-1">
            <h4 className="text-xs font-bold text-red-900">
              Form Submission Incomplete
            </h4>
            <p className="text-xs text-red-700 mt-0.5 font-medium">
              {validationErrorSummary}
            </p>
          </div>
        </div>
      )}

      {/* Server Success Alert Banner */}
      {isSuccess && createdAdmission && !validationErrorSummary && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in-0 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-emerald-900">
              Admission Application Created Successfully!
            </h4>
            <p className="text-xs text-emerald-700 mt-0.5">
              Application ID: <strong className="font-semibold">{createdAdmission.applicationId}</strong> for student <strong className="font-semibold">{createdAdmission.fullName}</strong> has been saved.
            </p>
          </div>
        </div>
      )}

      {/* Server Error Alert Banner */}
      {serverErrorMessage && !validationErrorSummary && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in-0 duration-200">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-red-900">
              Failed to Create Admission Application
            </h4>
            <p className="text-xs text-red-700 mt-0.5 font-medium">
              {serverErrorMessage}
            </p>
          </div>
        </div>
      )}

      {/* Form with dynamic key to guarantee 100% clean DOM reset on submit success */}
      <form key={formKey} onSubmit={handleSubmit(onSubmit, onError)} className="space-y-5">
        {/* 1. Application Setup */}
        <ApplicationSetupCard register={register} control={control} />

        {/* 2. Student Information */}
        <StudentInfoCard register={register} control={control} />

        {/* 3. Guardian & Contact */}
        <GuardianContactCard register={register} control={control} />

        {/* 4. Previous Education & Admission Needs */}
        <PreviousEducationCard register={register} control={control} />

        {/* 5. Fees Detail */}
        <FeesDetailCard register={register} control={control} />

        {/* 6. Initial Documents */}
        <InitialDocumentsCard />

        {/* 7. Application Confirmation */}
        <ApplicationConfirmationCard register={register} control={control} isSubmitting={isPending} />
      </form>
    </div>
  );
};
