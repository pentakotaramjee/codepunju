import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaPlanetScale } from '@prisma/adapter-planetscale'
import bcrypt from 'bcrypt'

const adapter = new PrismaPlanetScale({ url: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.create({
    data: {
      email: 'admin@codepunju.com',
      password: hashedPassword,
      role: 'admin'
    }
  })
  console.log('Admin user created')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })