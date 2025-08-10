// Root Layout - Similar to a base template in Spring Boot with Thymeleaf
// This wraps all pages in the application

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from '@/components/providers/session-provider'

// Font configuration - Next.js optimizes font loading
const inter = Inter({ subsets: ['latin'] })

// Metadata for SEO - like <head> tags in HTML
export const metadata: Metadata = {
  title: "Parent-Teacher Conference Scheduler",
  description: "Schedule your parent-teacher conferences easily",
};

// Root layout component - Server Component by default
// children prop contains the page content
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap entire app with session provider - like Spring Security context */}
        <Providers>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
