import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import { getMongoClientPromise } from "@/lib/mongodb-client";
import { ensureAppProfile } from "@/features/user/lib/ensure-profile";

const mongoClientPromise = getMongoClientPromise();

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  ...(mongoClientPromise
    ? { adapter: MongoDBAdapter(mongoClientPromise) }
    : {}),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  events: {
    async signIn({ user }) {
      if (user.id) {
        await ensureAppProfile({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        });
      }
    },
  },
});
