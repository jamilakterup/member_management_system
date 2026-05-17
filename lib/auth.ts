import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Demo users for testing
const DEMO_USERS = {
  'admin@example.com': {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin@123', // In production, this would be hashed
    role: 'district_admin',
  },
  'upazila@example.com': {
    id: '2',
    name: 'Upazila Officer',
    email: 'upazila@example.com',
    password: 'Upazila@123',
    role: 'upazila_admin',
  },
  'union@example.com': {
    id: '3',
    name: 'Union Officer',
    email: 'union@example.com',
    password: 'Union@123',
    role: 'union_admin',
  },
};

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required');
        }

        const user = DEMO_USERS[credentials.email as keyof typeof DEMO_USERS];
        
        if (!user || user.password !== credentials.password) {
          throw new Error('Invalid credentials');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 3600, // 1 hour
  },
  jwt: {
    maxAge: 3600, // 1 hour
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || 'demo-secret-key',
};
