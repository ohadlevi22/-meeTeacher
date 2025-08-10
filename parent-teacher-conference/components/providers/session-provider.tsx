// Session Provider Component - Wraps the app with authentication context
// Similar to Spring Security's SecurityContext being available throughout the app
// This is a Client Component because it uses React Context

'use client' // This directive makes it a Client Component

import { SessionProvider } from 'next-auth/react'

// Props interface - TypeScript way of defining component props
// In Java, this would be constructor parameters or setter methods
interface ProvidersProps {
  children: React.ReactNode
}

// Provider component that wraps the app
// Like having Spring Security filter chain wrap all requests
export function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  )
}