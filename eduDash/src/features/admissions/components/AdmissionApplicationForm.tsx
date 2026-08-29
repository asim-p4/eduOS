import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AdmissionFormValues,
  admissionSchema,
  generateApplicationId,
} from '../utils/admissionValidation.utils';
import { ApplicationSetupCard } from './ApplicationSetupCard';
import { StudentInfoCard } from './StudentInfoCard';
import { GuardianContactCard } from './GuardianContactCard';
import { PreviousEducationCard } from './PreviousEducationCard';
import { FeesDetailCard } from './FeesDetailCard';
import { InitialDocumentsCard } from './InitialDocumentsCard';
import { ApplicationConfirmationCard } from './ApplicationConfirmationCard';

export const AdmissionApplicationForm: React.FC = () => {
  // Generate a random unique Application ID on every page load
  const initialApplicationId = useMemo(() => generateApplicationId(), []);

  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AdmissionFormValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      applicationId: initialApplicationId,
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
    },
    mode: 'onTouched',
  });

  const onSubmit = (data: AdmissionFormValues) => {
    console.log('✅ Admission Application Form Submitted Successfully:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Top Notice Banner */}
      <div className="bg-noticebg border border-blue-100 rounded-2xl p-4">
        <div className="text-xs font-bold text-brand">New application</div>
        <p className="text-xs text-content-muted mt-0.5">
          Application ID will be generated automatically after save. Duplicate check runs on B-Form / CRC and guardian mobile.
        </p>
      </div>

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
      <ApplicationConfirmationCard register={register} isSubmitting={isSubmitting} />
    </form>
  );
};
