import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Kakao from 'next-auth/providers/kakao'
import { prisma } from '@/lib/db'

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim() ?? 'missing-google-client-id'
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() ?? 'missing-google-client-secret'
const kakaoClientId = process.env.KAKAO_CLIENT_ID?.trim() ?? 'missing-kakao-client-id'
const kakaoClientSecret = process.env.KAKAO_CLIENT_SECRET?.trim() ?? 'missing-kakao-client-secret'
const authSecret = process.env.AUTH_SECRET?.trim() ?? process.env.NEXTAUTH_SECRET?.trim()

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  trustHost: true,
  providers: [
    Google({
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    }),
    Kakao({
      clientId: kakaoClientId,
      clientSecret: kakaoClientSecret,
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
