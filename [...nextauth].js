import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Replace with real DB lookup
        if (credentials.email === "test@inkrealm.com" && credentials.password === "password") {
          return { id: 1, name: "Test User", email: "test@inkrealm.com" };
        }
        return null;
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
});
