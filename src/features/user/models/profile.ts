import { Schema, model, models } from "mongoose";

export interface IAppProfile {
  authId: string;
  email: string;
  name?: string;
  image?: string;
  username: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const AppProfileSchema = new Schema<IAppProfile>(
  {
    authId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true },
    name: { type: String },
    image: { type: String },
    username: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: true },
);

export const AppProfile =
  models.AppProfile<IAppProfile> ||
  model<IAppProfile>("AppProfile", AppProfileSchema);
