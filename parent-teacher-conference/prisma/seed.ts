// Seed script to populate the database with initial data
// Similar to @DataJpaTest with test data in Spring Boot

import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')
  
  // Create test users
  // Password for all test users: "password123"
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  // Create teacher
  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@example.com' },
    update: {},
    create: {
      email: 'teacher@example.com',
      password: hashedPassword,
      name: 'Ms. Johnson',
      role: Role.TEACHER
    }
  })
  
  console.log('✅ Created teacher:', teacher.email)
  
  // Create parents
  const parent1 = await prisma.user.upsert({
    where: { email: 'parent1@example.com' },
    update: {},
    create: {
      email: 'parent1@example.com',
      password: hashedPassword,
      name: 'John Smith',
      role: Role.PARENT
    }
  })
  
  const parent2 = await prisma.user.upsert({
    where: { email: 'parent2@example.com' },
    update: {},
    create: {
      email: 'parent2@example.com',
      password: hashedPassword,
      name: 'Jane Doe',
      role: Role.PARENT
    }
  })
  
  console.log('✅ Created parents:', parent1.email, parent2.email)
  
  // Create a sample conference day
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(0, 0, 0, 0)
  
  const conference = await prisma.conferenceDay.create({
    data: {
      teacherId: teacher.id,
      title: 'Fall 2024 Parent-Teacher Conference',
      description: 'Please come prepared to discuss your child\'s progress this semester.',
      date: tomorrow,
      startTime: '09:00',
      endTime: '17:00',
      slotDuration: 15,
      breakDuration: 5
    }
  })
  
  console.log('✅ Created conference:', conference.title)
  
  // Generate time slots for the conference
  const slots = []
  const startHour = 9
  const endHour = 17
  let currentMinutes = startHour * 60
  
  while (currentMinutes + 15 <= endHour * 60) {
    const slotStartTime = new Date(tomorrow)
    slotStartTime.setHours(Math.floor(currentMinutes / 60))
    slotStartTime.setMinutes(currentMinutes % 60)
    
    const slotEndTime = new Date(slotStartTime)
    slotEndTime.setMinutes(slotEndTime.getMinutes() + 15)
    
    slots.push({
      conferenceDayId: conference.id,
      startTime: slotStartTime,
      endTime: slotEndTime,
      isAvailable: true
    })
    
    currentMinutes += 20 // 15 minutes slot + 5 minutes break
  }
  
  await prisma.timeSlot.createMany({
    data: slots
  })
  
  console.log(`✅ Created ${slots.length} time slots`)
  
  // Create a sample booking
  const availableSlots = await prisma.timeSlot.findMany({
    where: {
      conferenceDayId: conference.id
    },
    take: 1
  })
  
  if (availableSlots.length > 0) {
    await prisma.booking.create({
      data: {
        parentId: parent1.id,
        timeSlotId: availableSlots[0].id,
        studentName: 'Tommy Smith',
        notes: 'I would like to discuss Tommy\'s math progress.'
      }
    })
    
    console.log('✅ Created sample booking')
  }
  
  console.log('🎉 Seed completed successfully!')
  console.log('\n📝 Test credentials:')
  console.log('Teacher: teacher@example.com / password123')
  console.log('Parent 1: parent1@example.com / password123')
  console.log('Parent 2: parent2@example.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })