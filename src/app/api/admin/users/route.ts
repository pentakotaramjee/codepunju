import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcrypt'

export async function POST(req: NextRequest) {
  const { email, password, role } = await req.json()

  // Check if any users exist
  const userCount = await prisma.user.count()

  // If no users exist, allow creating the first user without auth
  if (userCount === 0) {
    // First user is always admin
    const hashedPassword = await bcrypt.hash(password, 10)
    try {
      const user = await prisma.user.create({
        data: { email, password: hashedPassword, role: 'admin' }
      })
      return NextResponse.json(user)
    } catch (error) {
      return NextResponse.json({ error: 'Failed to create user' }, { status: 400 })
    }
  }

  // Otherwise, require admin auth
  const session = await auth()
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role }
    })
    return NextResponse.json(user)
  } catch (error) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 })
  }
}