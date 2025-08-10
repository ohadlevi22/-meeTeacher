// Conference Creation Page - Server Component that renders the form
// Similar to @GetMapping("/teacher/conferences/create") in Spring Boot

import { requireTeacher } from '@/lib/auth-utils'
import { Navigation } from '@/components/navigation'
import { ConferenceForm } from '@/components/teacher/conference-form'

export default async function CreateConferencePage() {
  // Ensure user is a teacher
  await requireTeacher()
  
  return (
    <>
      <Navigation />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Create Conference Day</h1>
          <p className="mt-2 text-sm text-gray-700">
            Set up a new parent-teacher conference day with automatic time slot generation
          </p>
        </div>
        
        <ConferenceForm />
      </div>
    </>
  )
}