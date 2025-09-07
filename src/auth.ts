import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        console.log(credentials);
        if (!credentials?.email || !credentials.password) return null;
        const payload = {
          email: credentials.email,
          password: credentials.password,
        };
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/users/signIn`, {
          method: "POST",
          body: JSON.stringify(payload),
          headers: {
            "content-type": "application/json",
          },
        });
        const data = await res.json();
        if (data.msg == "invalid password") {
          return null;
        }
        const { token } = data;
        const decoded = jwtDecode<{ id: string; email: string }>(token);

        return {
          id: decoded.id,
          email: decoded.email,
          token,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.token = user.token;
      }
      return token;
    },
    session({ session }) {
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};
