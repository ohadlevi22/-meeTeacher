// NextAuth API Route Handler
// This is like a REST controller endpoint in Spring Boot
// Handles all authentication endpoints: /api/auth/signin, /api/auth/signout, etc.

import NextAuth from 'next-auth'
import { authOptions } from '@/lib/auth'

// Create the NextAuth handler with our configuration
const handler = NextAuth(authOptions)

// Export as both GET and POST handlers
// In Spring Boot, this would be like having both @GetMapping and @PostMapping
export { handler as GET, handler as POST }