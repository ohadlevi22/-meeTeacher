// Server Actions for Conference Management
// These are like @Service methods in Spring Boot - they run on the server
// Server Actions are a new Next.js feature for handling mutations

'use server' // This directive makes all exports server actions

import { prisma } from '@/lib/prisma'
import { requireTeacher } from '@/lib/auth-utils'
import { revalidatePath } from 'next/cache'

// Interface for conference creation data
interface CreateConferenceData {
  title: string
  description: string
  date: string
  startTime: string
  endTime: string
  slotDuration: number
  breakDuration: number
}

// Create a new conference with time slots
// Similar to a @Transactional service method in Spring
export async function createConference(data: CreateConferenceData) {
  try {
    // Verify user is a teacher
    const teacher = await requireTeacher()
    
    // Parse the date and times
    const conferenceDate = new Date(data.date)
    const [startHour, startMin] = data.startTime.split(':').map(Number)
    const [endHour, endMin] = data.endTime.split(':').map(Number)
    
    // Create conference in a transaction - like @Transactional in Spring
    const conference = await prisma.$transaction(async (tx) => {
      // Create the conference day
      const newConference = await tx.conferenceDay.create({
        data: {
          teacherId: teacher.id,
          title: data.title,
          description: data.description || null,
          date: conferenceDate,
          startTime: data.startTime,
          endTime: data.endTime,
          slotDuration: data.slotDuration,
          breakDuration: data.breakDuration
        }
      })
      
      // Generate time slots
      const slots = generateTimeSlots(
        newConference.id,
        conferenceDate,
        startHour,
        startMin,
        endHour,
        endMin,
        data.slotDuration,
        data.breakDuration
      )
      
      // Bulk create time slots - like batch insert in JPA
      await tx.timeSlot.createMany({
        data: slots
      })
      
      return newConference
    })
    
    // Revalidate the conferences page cache - Next.js specific
    // This ensures the list page shows the new conference
    revalidatePath('/teacher/conferences')
    
    return { conferenceId: conference.id }
  } catch (error) {
    console.error('Error creating conference:', error)
    return { error: 'Failed to create conference' }
  }
}

// Helper function to generate time slots
// This is like a utility method in a Spring service
function generateTimeSlots(
  conferenceDayId: string,
  date: Date,
  startHour: number,
  startMin: number,
  endHour: number,
  endMin: number,
  slotDuration: number,
  breakDuration: number
) {
  const slots = []
  
  // Calculate total minutes
  const startTotalMinutes = startHour * 60 + startMin
  const endTotalMinutes = endHour * 60 + endMin
  
  // Generate slots
  let currentMinutes = startTotalMinutes
  
  while (currentMinutes + slotDuration <= endTotalMinutes) {
    // Create start time for this slot
    const slotStartTime = new Date(date)
    slotStartTime.setHours(Math.floor(currentMinutes / 60))
    slotStartTime.setMinutes(currentMinutes % 60)
    slotStartTime.setSeconds(0)
    slotStartTime.setMilliseconds(0)
    
    // Create end time for this slot
    const slotEndTime = new Date(slotStartTime)
    slotEndTime.setMinutes(slotEndTime.getMinutes() + slotDuration)
    
    // Add slot to array
    slots.push({
      conferenceDayId,
      startTime: slotStartTime,
      endTime: slotEndTime,
      isAvailable: true
    })
    
    // Move to next slot (including break time)
    currentMinutes += slotDuration + breakDuration
  }
  
  return slots
}

// Delete a conference
export async function deleteConference(conferenceId: string) {
  try {
    const teacher = await requireTeacher()
    
    // Verify ownership - like @PreAuthorize in Spring
    const conference = await prisma.conferenceDay.findFirst({
      where: {
        id: conferenceId,
        teacherId: teacher.id
      }
    })
    
    if (!conference) {
      return { error: 'Conference not found or unauthorized' }
    }
    
    // Delete conference (cascades to time slots and bookings)
    await prisma.conferenceDay.delete({
      where: { id: conferenceId }
    })
    
    revalidatePath('/teacher/conferences')
    return { success: true }
  } catch (error) {
    console.error('Error deleting conference:', error)
    return { error: 'Failed to delete conference' }
  }
}