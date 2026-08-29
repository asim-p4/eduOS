import mongoose, { Document, Schema } from "mongoose";

// Interface & Schema for Department
export interface IDepartment extends Document {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const departmentSchema = new Schema<IDepartment>(
  {
    name: {
      type: String,
      required: [true, "Department name is required"],
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export const Department = mongoose.model<IDepartment>("Department", departmentSchema);

// Interface & Schema for Module
export interface IModule extends Document {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const moduleSchema = new Schema<IModule>(
  {
    name: {
      type: String,
      required: [true, "Module name is required"],
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export const SystemModule = mongoose.model<IModule>("SystemModule", moduleSchema);
