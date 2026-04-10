import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Kakao from 'next-auth/providers/kakao'
import { prisma } from '@/lib/db'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Kakao({
      clientId: process.env.KAKAO_CLIENT_ID!,
      clientSecret: process.env.KAKAO_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!account) return false

      try {
        const existing = await prisma.user.findFirst({
          where: {
            provider: account.provider,
            providerId: account.providerAccountId,
          },
        })

        if (!existing) {
          await prisma.user.create({
            data: {
              displayName: user.name ?? '익명',
              avatarUrl: user.image ?? null,
              email: user.email ?? null,
              provider: account.provider,
              providerId: account.providerAccountId,
            },
          })
        }
        return true
      } catch (e) {
        console.error('signIn error', e)
        return false
      }
    },

    async session({ session, token }) {
      if (token.sub && session.user) {
        const dbUser = await prisma.user.findFirst({
          where: {
            provider: token.provider as string,
            providerId: token.providerId as string,
          },
        })
        if (dbUser) {
          session.user.id = dbUser.id
          session.user.displayName = dbUser.displayName
          session.user.role = dbUser.role
          session.user.isBanned = dbUser.isBanned
        }
      }
      return session
    },

    async jwt({ token, account }) {
      if (account) {
        token.provider = account.provider
        token.providerId = account.providerAccountId
      }
      return token
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
})
