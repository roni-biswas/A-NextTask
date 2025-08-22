import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // Credentials Provider
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Demo: you should validate user from DB
        if (
          credentials.email === "test@test.com" &&
          credentials.password === "123456"
        ) {
          return { id: 1, name: "Test User", email: "test@test.com" };
        }
        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login", // use your login page
  },

  callbacks: {
    async redirect({ url, baseUrl }) {
      return "/products"; // after login go to products
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
