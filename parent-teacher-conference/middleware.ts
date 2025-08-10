// Middleware - Runs before every request, similar to Spring Security filters
// Protects routes based on authentication and roles

import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import { Role } from '@prisma/client'

// Custom middleware with role-based access control
// Like @PreAuthorize annotations in Spring Security
export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname
    
    // Role-based route protection
    // Teacher routes - like @PreAuthorize("hasRole('TEACHER')")
    if (path.startsWith('/teacher') && token?.role !== Role.TEACHER) {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
    
    // Parent routes - like @PreAuthorize("hasRole('PARENT')")
    if (path.startsWith('/parent') && token?.role !== Role.PARENT) {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
    
    // Dashboard redirect based on role
    if (path === '/dashboard') {
      if (token?.role === Role.TEACHER) {
        return NextResponse.redirect(new URL('/teacher/conferences', req.url))
      } else if (token?.role === Role.PARENT) {
        return NextResponse.redirect(new URL('/parent/book', req.url))
      }
    }
    
    return NextResponse.next()
  },
  {
    // Configuration for which routes require authentication
    callbacks: {
      // This callback runs to determine if the user is authorized
      authorized: ({ token }) => !!token
    },
  }
)

// Configure which routes the middleware should run on
// Similar to Spring Security's antMatchers()
export const config = {
  matcher: [
    // Protected routes
    '/dashboard/:path*',
    '/teacher/:path*',
    '/parent/:path*',
    // Exclude public routes and API routes
    '/((?!api|_next/static|_next/image|favicon.ico|login|register|$).*)',
  ]
}