import React, { useRef, useState, useMemo } from 'react';
import { UseFormRegister, Control, Controller, useWatch } from 'react-hook-form';
import { ChevronDown, Upload, CheckCircle2 } from 'lucide-react';
import { Country, City } from 'country-state-city';
import { AdmissionFormValues } from '../types/admissions';
import { formatCnicString } from '../utils/admissionValidation.utils';
import { useRoles } from '@/features/roles/hooks/useRoles';
import { FormFieldError } from '@/components/common/FormFieldError';
import { DatePicker } from '@/components/common/DatePicker';

interface StudentInfoCardProps {
  register: UseFormRegister<AdmissionFormValues>;
  control: Control<AdmissionFormValues>;
}

const GENDERS = ['Male', 'Female', 'Other'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// All countries sorted with Pakistan prioritized at top
const ALL_COUNTRIES = Country.getAllCountries();
const PAKISTAN = ALL_COUNTRIES.find((c) => c.isoCode === 'PK');
const OTHER_COUNTRIES = ALL_COUNTRIES.filter((c) => c.isoCode !== 'PK');
const SORTED_COUNTRIES = PAKISTAN ? [PAKISTAN, ...OTHER_COUNTRIES] : ALL_COUNTRIES;

export const StudentInfoCard: React.FC<StudentInfoCardProps> = ({
  register,
  control,
}) => {
  const [photoName, setPhotoName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Live roles fetched directly from the Roles API via useRoles() hook
  const { data: roles = [] } = useRoles();

  // Watch selected nationality / country dynamically
  const nationality = useWatch({
    control,
    name: 'nationality',
  });

  // Dynamically compute cities based on selected country
  const availableCities = useMemo(() => {
    const matchedCountry =
      SORTED_COUNTRIES.find(
        (c) =>
          c.name.toLowerCase() === (nationality || 'pakistan').toLowerCase() ||
          (nationality === 'Pakistani' && c.isoCode === 'PK')
      ) || PAKISTAN;

    const isoCode = matchedCountry ? matchedCountry.isoCode : 'PK';
    const cityList = City.getCitiesOfCountry(isoCode) || [];

    // Return unique city names
    const uniqueCityNames = Array.from(new Set(cityList.map((c) => c.name)));
    return uniqueCityNames.sort((a, b) => a.localeCompare(b));
  }, [nationality]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
    }
  };

  return (
    <div className="bg-card border border-divider rounded-2xl p-6 space-y-6 shadow-xs">
      {/* Section Header */}
      <div>
        <h2 className="text-base font-bold text-content-main tracking-tight">
          2. Student Information
        </h2>
        <p className="text-xs text-content-subtle mt-0.5 font-normal">
          Core identity and contact information for the applicant.
        </p>
      </div>

      {/* Row 1: Full Name, Gender, Date of Birth, B-Form / CRC No. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('fullName')}
            placeholder="Enter student full name"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="fullName" className="mt-1" />
        </div>

        {/* Gender */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Gender <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              {...register('gender')}
              defaultValue=""
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="" disabled>
                Select gender
              </option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="gender" className="mt-1" />
        </div>

        {/* Date of Birth with Calendar Popover */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <Controller
            control={control}
            name="dateOfBirth"
            render={({ field, fieldState }) => (
              <DatePicker
                value={field.value}
                onChange={field.onChange}
                placeholder="DD / MM / YYYY"
                error={!!fieldState.error}
              />
            )}
          />
          <FormFieldError control={control} name="dateOfBirth" className="mt-1" />
        </div>

        {/* B-Form / CRC No. with Automatic Masking & Validation */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            B-Form / CRC No. <span className="text-red-500">*</span>
          </label>
          <Controller
            control={control}
            name="bFormNo"
            render={({ field }) => (
              <input
                type="text"
                value={field.value || ''}
                onChange={(e) => field.onChange(formatCnicString(e.target.value))}
                placeholder="XXXXX-XXXXXXX-X"
                maxLength={15}
                className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors font-mono tracking-wide"
              />
            )}
          />
          <FormFieldError control={control} name="bFormNo" className="mt-1" />
        </div>
      </div>

      {/* Row 2: Mobile Number, Blood Group, City, Nationality */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Mobile Number */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Mobile Number
          </label>
          <input
            type="text"
            {...register('mobileNumber')}
            placeholder="Optional (e.g. +92 300 1234567)"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="mobileNumber" className="mt-1" />
        </div>

        {/* Blood Group */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Blood Group
          </label>
          <div className="relative">
            <select
              {...register('bloodGroup')}
              defaultValue=""
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="bloodGroup" className="mt-1" />
        </div>

        {/* Dynamic City Dropdown (Populated by country-state-city) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            City <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              {...register('city')}
              defaultValue=""
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="" disabled>
                Select city
              </option>
              {availableCities.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="city" className="mt-1" />
        </div>

        {/* Dynamic Nationality / Country Dropdown */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Nationality
          </label>
          <div className="relative">
            <select
              {...register('nationality')}
              defaultValue="Pakistan"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              {SORTED_COUNTRIES.map((country) => (
                <option key={country.isoCode} value={country.name}>
                  {country.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="nationality" className="mt-1" />
        </div>
      </div>

      {/* Row 3: Student Email & Student Role (Both Mandatory) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Student Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Student Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            {...register('studentEmail')}
            placeholder="e.g. student@eduos.com"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="studentEmail" className="mt-1" />
        </div>

        {/* Student Role Select (Live from Backend Roles API) */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Role <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              {...register('studentRole')}
              defaultValue="Student"
              className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body outline-none appearance-none transition-colors pr-9 cursor-pointer focus:border-brand"
            >
              <option value="" disabled>
                Select role...
              </option>
              {roles.map((r) => (
                <option key={r.id} value={r.name}>
                  {r.name}
                </option>
              ))}
              {!roles.some((r) => r.name.toLowerCase() === 'student') && (
                <option value="Student">Student</option>
              )}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle pointer-events-none" />
          </div>
          <FormFieldError control={control} name="studentRole" className="mt-1" />
        </div>
      </div>

      {/* Row 4: Address (3 cols) + Student Photo Card (1 col) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
        {/* Address */}
        <div className="md:col-span-3 space-y-1.5">
          <label className="text-xs font-semibold text-content-main">
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('address')}
            placeholder="Enter current residential address"
            className="w-full px-3.5 py-2 text-sm bg-card border border-divider rounded-xl text-content-body placeholder:text-content-subtle outline-none focus:border-brand transition-colors"
          />
          <FormFieldError control={control} name="address" className="mt-1" />

          {/* Special Support Checkbox */}
          <label className="flex items-center gap-2 pt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              {...register('specialSupportRequired')}
              className="w-4 h-4 rounded text-brand focus:ring-0 border-divider accent-brand cursor-pointer"
            />
            <span className="text-xs font-medium text-content-body">
              Special learning / medical support required
            </span>
          </label>
        </div>

        {/* Student Photo Card */}
        <div className="md:col-span-1 bg-noticebg border border-dashed border-blue-200 rounded-2xl p-4 flex flex-col justify-between h-full">
          <div>
            <h4 className="text-xs font-bold text-content-main">Student Photo</h4>
            <p className="text-[11px] text-content-subtle mt-0.5">
              Upload passport-size photo
            </p>
          </div>

          <div className="pt-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-card border border-divider text-content-main rounded-xl hover:bg-hoverbg transition-colors shadow-2xs cursor-pointer"
            >
              {photoName ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="truncate max-w-[100px]">{photoName}</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5 text-content-muted" />
                  <span>Upload</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
