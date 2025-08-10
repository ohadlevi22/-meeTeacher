// NextAuth Configuration - Similar to Spring Security Configuration
// In Spring Boot, you'd use @EnableWebSecurity and SecurityFilterChain
// NextAuth handles sessions, JWT tokens, and authentication flow

import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { Role } from '@prisma/client'

// Type augmentation for NextAuth - like extending UserDetails in Spring Security
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: Role
    }
  }
  
  interface User {
    role: Role
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: Role
  }
}

// NextAuth configuration - Similar to SecurityFilterChain in Spring Security
export const authOptions: NextAuthOptions = {
  // Authentication providers - like AuthenticationProvider in Spring
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      // This is like the authenticate() method in Spring's AuthenticationProvider
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Invalid credentials')
        }

        // Find user in database - like UserDetailsService.loadUserByUsername()
        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          }
        })

        if (!user) {
          throw new Error('User not found')
        }

        // Verify password - like PasswordEncoder.matches() in Spring
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          throw new Error('Invalid password')
        }

        // Return user object - will be stored in JWT/session
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    })
  ],
  
  // Session configuration - like HttpSecurity.sessionManagement() in Spring
  session: {
    strategy: 'jwt', // Using JWT instead of database sessions for simplicity
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  
  // JWT configuration - similar to JwtTokenProvider in Spring
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  
  // Custom pages - like .formLogin().loginPage() in Spring Security
  pages: {
    signIn: '/login',
    error: '/login',
  },
  
  // Callbacks - interceptors for auth flow, like filters in Spring Security
  callbacks: {
    // JWT callback - called whenever a JWT is created, updated or accessed
    async jwt({ token, user }) {
      if (user) {
        // Add custom fields to JWT token
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    
    // Session callback - shapes the session object returned to the client
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id
        session.user.role = token.role
      }
      return session
    }
  },
  
  // Enable debug messages in development
  debug: process.env.NODE_ENV === 'development',
  
  // Secret for encrypting tokens - like jwt.secret in Spring
  secret: process.env.NEXTAUTH_SECRET
}