import { connectDB } from "@/lib/db";
import { AppProfile } from "@/features/user/models/profile";

function slugifyUsername(base: string): string {
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 20);
  return slug || "user";
}

async function uniqueUsername(base: string): Promise<string> {
  let candidate = slugifyUsername(base);
  let suffix = 0;

  while (true) {
    const exists = await AppProfile.findOne({ username: candidate }).lean();
    if (!exists) return candidate;
    suffix += 1;
    candidate = `${slugifyUsername(base)}${suffix}`;
  }
}

export async function ensureAppProfile(user: {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
}) {
  if (!user.email) return null;

  await connectDB();

  const existing = await AppProfile.findOne({ authId: user.id }).lean();
  if (existing) {
    await AppProfile.updateOne(
      { authId: user.id },
      {
        $set: {
          email: user.email,
          name: user.name ?? undefined,
          image: user.image ?? undefined,
        },
      },
    );
    return existing;
  }

  const emailLocal = user.email.split("@")[0] ?? "user";
  const username = await uniqueUsername(emailLocal);

  const profile = await AppProfile.create({
    authId: user.id,
    email: user.email,
    name: user.name ?? undefined,
    image: user.image ?? undefined,
    username,
  });

  return profile.toObject();
}
