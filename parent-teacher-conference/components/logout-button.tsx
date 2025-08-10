// Logout Button - Client Component because it handles user interaction
// In Spring Boot, this would be a form with POST to /logout

'use client'

import { signOut } from 'next-auth/react'

export function LogoutButton() {
  // Handle logout - calls NextAuth signOut function
  // Similar to Spring Security's /logout endpoint
  const handleLogout = () => {
    signOut({ callbackUrl: '/' })
  }
  
  return (
    <button
      onClick={handleLogout}
      className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
    >
      Logout
    </button>
  )
}