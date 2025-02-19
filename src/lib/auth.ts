import { DrizzleAdapter } from "@auth/drizzle-adapter"
import NextAuth from "next-auth"
import EmailProvider from "next-auth/providers/email"
import { db } from "./drizzle"

export const { auth, handlers, signIn, signOut } = NextAuth({
  pages: {
    signIn: '/auth',
    signOut: '/auth',
    error: '/auth',
    verifyRequest: '/auth',
    newUser: '/'
  },
  adapter: DrizzleAdapter (db),
  providers: [
    EmailProvider({
      server: process.env.EMAIL_SERVER,
      from: process.env.EMAIL_FROM
    }),
  ],
})