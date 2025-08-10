// Teacher Conferences List Page - Server Component
// Lists all conferences created by the current teacher
// Similar to a @GetMapping("/teacher/conferences") in Spring Boot

import { requireTeacher } from '@/lib/auth-utils'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { format } from 'date-fns'
import { Navigation } from '@/components/navigation'

export default async function TeacherConferencesPage() {
  // Ensure user is a teacher - like @PreAuthorize in Spring
  const teacher = await requireTeacher()
  
  // Fetch conferences from database - like repository.findByTeacherId() in Spring Data
  const conferences = await prisma.conferenceDay.findMany({
    where: {
      teacherId: teacher.id
    },
    include: {
      timeSlots: {
        include: {
          booking: true // Include booking info to count booked slots
        }
      }
    },
    orderBy: {
      date: 'desc' // Most recent first
    }
  })
  
  return (
    <>
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">My Conferences</h1>
            <p className="mt-2 text-sm text-gray-700">
              Manage your parent-teacher conference days
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <Link
              href="/teacher/conferences/create"
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
            >
              Create Conference
            </Link>
          </div>
        </div>
        
        {conferences.length === 0 ? (
          <div className="mt-8 text-center">
            <p className="text-gray-500">No conferences created yet.</p>
            <Link
              href="/teacher/conferences/create"
              className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-500"
            >
              Create your first conference →
            </Link>
          </div>
        ) : (
          <div className="mt-8 flex flex-col">
            <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          Title
                        </th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          Date
                        </th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          Time
                        </th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          Slots
                        </th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                          Booked
                        </th>
                        <th className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {conferences.map((conference) => {
                        const bookedSlots = conference.timeSlots.filter(
                          slot => slot.booking !== null
                        ).length
                        
                        return (
                          <tr key={conference.id}>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900">
                              {conference.title}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {format(new Date(conference.date), 'PPP')}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {conference.startTime} - {conference.endTime}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {conference.timeSlots.length}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {bookedSlots} / {conference.timeSlots.length}
                            </td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                              <Link
                                href={`/teacher/conferences/${conference.id}`}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                View Details
                              </Link>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

// Helper function to format date - install date-fns for date formatting
// npm install date-fns