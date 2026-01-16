import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "../../../generated/prisma/client";
import { PrismaPlanetScale } from '@prisma/adapter-planetscale';

const adapter = new PrismaPlanetScale({ url: process.env.DATABASE_URL! });

const prisma = new PrismaClient({ adapter });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Save to database
    try {
      await prisma.lead.create({
        data: {
          name,
          email,
          phone,
          service,
          message,
        },
      });
    } catch (dbError) {
      console.error("Database error:", dbError);
      // Continue anyway for now
    }

    console.log("New lead received:", {
      name,
      email,
      phone,
      service,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}