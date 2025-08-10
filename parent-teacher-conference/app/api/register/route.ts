// Registration API Route - Similar to a @RestController in Spring Boot
// Handles POST /api/register

import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { Role } from '@prisma/client'

// POST handler - like @PostMapping in Spring Boot
export async function POST(request: NextRequest) {
  try {
    // Parse JSON body - Spring Boot does this automatically with @RequestBody
    const body = await request.json()
    const { email, password, name, role } = body
    
    // Validation - In Spring, you'd use @Valid and Bean Validation
    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    // Validate role enum
    if (!Object.values(Role).includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 }
      )
    }
    
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })
    
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 } // Conflict
      )
    }
    
    // Hash password - like PasswordEncoder.encode() in Spring Security
    const hashedPassword = await bcrypt.hash(password, 10)
    
    // Create user - like repository.save() in Spring Data JPA
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role
      },
      // Select fields to return - like projection in Spring Data
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    })
    
    // Return success response - like ResponseEntity.ok() in Spring
    return NextResponse.json(
      { 
        message: 'User created successfully',
        user 
      },
      { status: 201 } // Created
    )
    
  } catch (error) {
    // Error handling - like @ExceptionHandler in Spring
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}