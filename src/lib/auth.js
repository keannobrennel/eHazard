import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";

// NextAuth is used here as a session/cookie layer on top of EGov's own
// login flow (see src/app/api/auth/egov/callback/route.js), not as an
// independent auth provider. EGov remains the single source of identity.
export const authOptions = {
  providers: [
    CredentialsProvider({
      id: "egov",
      name: "EGov",
      credentials: {
        egovId: {},
        name: {},
        email: {},
        phone: {},
      },
      async authorize(credentials) {
        if (!credentials?.egovId) return null;

        const user = await prisma.user.upsert({
          where: { egovId: credentials.egovId },
          update: {
            name: credentials.name || undefined,
            email: credentials.email || undefined,
            phone: credentials.phone || undefined,
          },
          create: {
            egovId: credentials.egovId,
            name: credentials.name,
            email: credentials.email,
            phone: credentials.phone,
          },
        });

        return {
          id: user.id,
          egovId: user.egovId,
          name: user.name,
          email: user.email,
          role: user.role,
          verified: user.verified,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.egovId = user.egovId;
        token.role = user.role;
        token.verified = user.verified;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.egovId = token.egovId;
      session.user.role = token.role;
      session.user.verified = token.verified;
      return session;
    },
  },
  pages: {
    signIn: "/", // EGov sign-in button lives on the home page
  },
};
