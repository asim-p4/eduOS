import React, { useState } from 'react';
import { Upload, CheckCircle2 } from 'lucide-react';
import { InitialDocumentItem } from '../types/admissions';

const INITIAL_DOCUMENTS: InitialDocumentItem[] = [
  {
    id: 'bform',
    title: 'Student B-Form / CRC',
    description: 'Identity document',
    requirement: 'Required',
    status: 'Not uploaded',
  },
  {
    id: 'cnic',
    title: 'Guardian CNIC',
    description: 'Primary guardian identity',
    requirement: 'Required',
    status: 'Not uploaded',
  },
  {
    id: 'birth-cert',
    title: 'Birth Certificate',
    description: 'Proof of date of birth',
    requirement: 'Optional',
    status: 'Not uploaded',
  },
  {
    id: 'photos',
    title: 'Student Photographs',
    description: 'Passport-size photographs',
    requirement: 'Optional',
    status: 'Not uploaded',
  },
  {
    id: 'report-card',
    title: 'Previous Report Card',
    description: 'Last academic result',
    requirement: 'Optional',
    status: 'Not uploaded',
  },
  {
    id: 'slc',
    title: 'School Leaving Certificate',
    description: 'If applicable',
    requirement: 'Optional',
    status: 'Not uploaded',
  },
];

export const InitialDocumentsCard: React.FC = () => {
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});

  const handleFileUpload = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedDocs((prev) => ({
        ...prev,
        [docId]: file.name,
      }));
    }
  };

  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          6. Initial Documents
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Upload now or continue with missing items in the Documents tab.
        </p>
      </div>

      {/* Documents List */}
      <div className="divide-y divide-divider">
        {INITIAL_DOCUMENTS.map((doc) => {
          const uploadedFileName = uploadedDocs[doc.id];
          const isUploaded = !!uploadedFileName;

          return (
            <div
              key={doc.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              {/* Document Title & Description */}
              <div className="sm:w-1/3">
                <div className="text-xs font-semibold text-content-main">
                  {doc.title}
                </div>
                <div className="text-[11px] text-content-subtle">
                  {doc.description}
                </div>
              </div>

              {/* Requirement Badge */}
              <div className="sm:w-1/4">
                <span
                  className={`inline-block px-2.5 py-0.5 text-[11px] font-semibold rounded-lg ${
                    doc.requirement === 'Required'
                      ? 'bg-amber-50 text-amber-600 border border-amber-200'
                      : 'bg-blue-50 text-blue-600 border border-blue-200'
                  }`}
                >
                  {doc.requirement}
                </span>
              </div>

              {/* Upload Button + Status Text */}
              <div className="flex items-center gap-3 sm:justify-end sm:w-1/3">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-card border border-divider text-content-body rounded-xl hover:bg-hoverbg transition-colors shadow-2xs cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileUpload(doc.id, e)}
                  />
                  {isUploaded ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Replace</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5 text-content-muted" />
                      <span>Upload</span>
                    </>
                  )}
                </label>

                <span
                  className={`text-xs ${
                    isUploaded
                      ? 'text-emerald-600 font-medium truncate max-w-[120px]'
                      : 'text-content-subtle'
                  }`}
                >
                  {isUploaded ? uploadedFileName : 'Not uploaded'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
