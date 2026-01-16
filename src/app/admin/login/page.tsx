import { prisma } from '@/lib/prisma'
import LoginForm from './LoginForm'
import SetupForm from './SetupForm'

export default async function AdminLogin() {
  try {
    const userCount = await prisma.user.count()

    if (userCount === 0) {
      return <SetupForm />
    }

    return <LoginForm />
  } catch (error) {
    console.error('Database error:', error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Database Connection Error
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Unable to connect to the database. Please check your database configuration.
            </p>
          </div>
        </div>
      </div>
    )
  }
}