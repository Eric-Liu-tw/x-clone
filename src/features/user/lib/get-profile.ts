import { connectDB } from "@/lib/db";
import { AppProfile } from "@/features/user/models/profile";

export async function getProfileByUsername(username: string) {
  await connectDB();
  return AppProfile.findOne({ username }).lean();
}

export async function getProfileByAuthId(authId: string) {
  await connectDB();
  return AppProfile.findOne({ authId }).lean();
}
