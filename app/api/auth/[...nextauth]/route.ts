import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Demo Login",
      credentials: {
        name: { label: "Your name", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.name) return null;

        let user = await prisma.user.findFirst({
          where: { name: credentials.name },
        });
        if (!user) {
          user = await prisma.user.create({
            data: { name: credentials.name },
          });
        }
        return {
          id: user.id,
          name: user.name,
          email: user.email ?? `${user.name?.toLowerCase()}@demo.local`,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
