// Prisma Client Singleton Pattern
// Similar to @Component or @Repository in Spring Boot - ensures single instance
// This prevents multiple Prisma Client instances in development (hot reloading issue)

import { PrismaClient } from '@prisma/client'

// In Spring Boot, you'd use @Autowired for dependency injection
// In Next.js, we use a singleton pattern for database connections

// TypeScript declaration to add prisma to global type
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

// Create Prisma Client instance
// In production: create new instance
// In development: reuse existing instance (prevents too many connections during hot reload)
export const prisma = global.prisma || new PrismaClient({
  // Log SQL queries in development - like spring.jpa.show-sql=true
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
})

// In development, save the instance to global to survive hot reloads
if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma
}

// This is equivalent to having a @Repository bean in Spring Boot
// You can import this prisma instance anywhere in your app
export default prisma