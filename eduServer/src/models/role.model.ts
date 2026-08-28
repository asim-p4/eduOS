import mongoose, { Document, Schema } from "mongoose";

export interface IModulePermission {
  module: string;
  actions: ("view" | "create" | "edit" | "delete" | "manage")[];
}

export interface IRole extends Document {
  name: string;
  description: string;
  department: string;
  type: "System" | "Custom";
  status: "Active" | "Inactive";
  usersCount: number;
  permissions: IModulePermission[];
  createdAt: Date;
  updatedAt: Date;
}

const modulePermissionSchema = new Schema<IModulePermission>(
  {
    module: {
      type: String,
      required: true,
      trim: true,
    },
    actions: {
      type: [String],
      enum: ["view", "create", "edit", "delete", "manage"],
      default: [],
    },
  },
  { _id: false }
);

const roleSchema = new Schema<IRole>(
  {
    name: {
      type: String,
      required: [true, "Role name is required"],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["System", "Custom"],
      default: "Custom",
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    usersCount: {
      type: Number,
      default: 0,
    },
    permissions: {
      type: [modulePermissionSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Role = mongoose.model<IRole>("Role", roleSchema);
