// Navigation Component - Server Component that shows role-based navigation
// Similar to using Spring Security's sec:authorize in Thymeleaf templates

import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth-utils'
import { Role } from '@prisma/client'
import { LogoutButton } from './logout-button'

export async function Navigation() {
  // Get current user from session - like SecurityContextHolder in Spring
  const user = await getCurrentUser()
  
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo/Brand */}
            <Link href="/" className="text-xl font-semibold text-gray-900">
              Conference Scheduler
            </Link>
            
            {/* Navigation Links - Conditional rendering based on role */}
            {/* In Spring Boot, you'd use sec:authorize="hasRole('TEACHER')" */}
            {user && (
              <div className="ml-10 flex items-baseline space-x-4">
                {user.role === Role.TEACHER ? (
                  // Teacher navigation items
                  <>
                    <Link
                      href="/teacher/conferences"
                      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      My Conferences
                    </Link>
                    <Link
                      href="/teacher/conferences/create"
                      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Create Conference
                    </Link>
                    <Link
                      href="/teacher/bookings"
                      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      View Bookings
                    </Link>
                  </>
                ) : (
                  // Parent navigation items
                  <>
                    <Link
                      href="/parent/book"
                      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Book Conference
                    </Link>
                    <Link
                      href="/parent/bookings"
                      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      My Bookings
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
          
          {/* Right side - User info and logout */}
          <div className="flex items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {user.name} ({user.role.toLowerCase()})
                </span>
                <LogoutButton />
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}