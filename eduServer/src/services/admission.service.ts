import { Admission, IAdmission } from "../models/admission.model.js";
import { CreateAdmissionInput } from "../validations/admission.validation.js";

// Create a new Admission application
export const createAdmission = async (
  input: CreateAdmissionInput
): Promise<IAdmission> => {
  // Check if Application ID already exists
  const existingApp = await Admission.findOne({
    applicationId: input.applicationId,
  });
  if (existingApp) {
    const error: any = new Error(
      `Application with ID '${input.applicationId}' already exists`
    );
    error.statusCode = 409;
    throw error;
  }

  // Check if B-Form is already registered in the same academic year
  const duplicateBForm = await Admission.findOne({
    bFormNo: input.bFormNo,
    academicYear: input.academicYear,
  });
  if (duplicateBForm) {
    const error: any = new Error(
      `An application for B-Form '${input.bFormNo}' already exists for academic year ${input.academicYear}`
    );
    error.statusCode = 409;
    throw error;
  }

  const newAdmission = await Admission.create(input);
  return newAdmission;
};

// Fetch all Admission applications
export const getAdmissions = async (): Promise<IAdmission[]> => {
  return Admission.find().sort({ createdAt: -1 });
};

// Fetch a single Admission application by ID
export const getAdmissionById = async (
  id: string
): Promise<IAdmission | null> => {
  const admission = await Admission.findById(id);
  if (!admission) {
    const error: any = new Error(`Admission application not found`);
    error.statusCode = 404;
    throw error;
  }
  return admission;
};
