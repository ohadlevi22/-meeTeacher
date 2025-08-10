// Authentication utility functions
// Similar to custom UserDetailsService methods in Spring Security

import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { redirect } from 'next/navigation'
import { Role } from '@prisma/client'

// Get current session - like SecurityContextHolder.getContext() in Spring
export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  return session?.user
}

// Check if user is authenticated - like isAuthenticated() in Spring
export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login')
  }
  return user
}

// Check if user has specific role - like hasRole() in Spring Security
export async function requireRole(role: Role) {
  const user = await requireAuth()
  if (user.role !== role) {
    redirect('/unauthorized')
  }
  return user
}

// Check if user is a teacher - like @PreAuthorize("hasRole('TEACHER')") in Spring
export async function requireTeacher() {
  return requireRole(Role.TEACHER)
}

// Check if user is a parent - like @PreAuthorize("hasRole('PARENT')") in Spring
export async function requireParent() {
  return requireRole(Role.PARENT)
}