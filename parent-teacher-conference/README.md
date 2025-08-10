# Parent-Teacher Conference Scheduler

A Next.js application for scheduling parent-teacher conferences with role-based access control.

## Tech Stack

- **Next.js 14+** with App Router (similar to Spring Boot MVC)
- **TypeScript** for type safety (like Java's static typing)
- **Prisma ORM** with SQLite (similar to JPA/Hibernate with H2)
- **NextAuth.js** for authentication (like Spring Security)
- **Tailwind CSS** for styling
- **Server Components** by default (like server-side rendering in Spring)

## Key Concepts for Java Developers

### Server Components vs Client Components
- **Server Components** (default): Run on server, can access database directly - like Spring @Controller
- **Client Components** ('use client'): Run in browser, handle interactivity - like JavaScript/AJAX in Spring views

### Server Actions
- Functions marked with 'use server' that handle mutations
- Similar to @PostMapping endpoints in Spring Boot
- Can be called directly from forms without API routes

### File-based Routing
- `app/page.tsx` → `/` (like @RequestMapping("/"))
- `app/teacher/page.tsx` → `/teacher`
- Route groups `(auth)` for organization without affecting URL

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma migrate dev
```

3. Seed the database with test data:
```bash
npx prisma db seed
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Test Credentials

After running the seed script, you can login with:

- **Teacher**: teacher@example.com / password123
- **Parent 1**: parent1@example.com / password123
- **Parent 2**: parent2@example.com / password123

## Features Implemented

### Phase 1 - Foundation ✅
- Next.js setup with TypeScript, Tailwind, Prisma
- Database schema with clear relationships
- Authentication with role-based access (teacher vs parent)
- Layouts with role-based navigation

### Phase 2 - Core Functionality (Partial)
- **Teacher Dashboard**: ✅
  - Create conference day with date and time slots
  - Auto-generate time slots
  - View conferences list
- **Parent Dashboard**: 🚧 In Progress
  - Book available slots
  - View bookings

## Project Structure

```
app/
├── (auth)/           # Auth pages (login, register)
├── (dashboard)/      # Protected routes
│   ├── teacher/      # Teacher-only pages
│   └── parent/       # Parent pages
├── api/              # API routes
│   ├── auth/         # NextAuth endpoints
│   └── register/     # Registration endpoint
├── actions/          # Server actions (mutations)
└── layout.tsx        # Root layout with providers

components/           # Reusable UI components
lib/                 # Utilities
├── prisma.ts        # Prisma client singleton
├── auth.ts          # NextAuth configuration
└── auth-utils.ts    # Auth helper functions

prisma/
├── schema.prisma    # Database schema (like JPA entities)
└── seed.ts          # Seed data script
```

## Database Schema

- **Users**: Teachers and parents with role field
- **ConferenceDays**: Created by teachers
- **TimeSlots**: Individual bookable slots
- **Bookings**: Links parents to time slots

## Development Tips

### View Database
```bash
npx prisma studio
```

### Reset Database
```bash
npx prisma migrate reset
```

### Type Generation
Prisma automatically generates TypeScript types from your schema:
```bash
npx prisma generate
```

## Next Steps

1. Complete parent booking interface
2. Add booking constraints (one per conference)
3. Teacher booking management view
4. Email notifications
5. Export functionality