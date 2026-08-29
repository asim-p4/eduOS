import React from 'react';
import { PageHeader } from '@/components/header/PageHeader';
import { Button } from '@/components/common/Button';
import { AdmissionApplicationForm } from '../components/AdmissionApplicationForm';

export const NewAdmissionPage: React.FC = () => {
  return (
    <div className="bg-app space-y-5 p-6">
      {/* 1. Header (Only Save Draft, no Back button as requested) */}
      <PageHeader
        title="New Admission Application"
        subtitle="Create a new applicant record and start the admission lifecycle."
      >
        <Button type="button" variant="secondary">
          Save Draft
        </Button>
      </PageHeader>

      {/* 2. Full Application Form */}
      <AdmissionApplicationForm />
    </div>
  );
};
