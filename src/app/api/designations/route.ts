import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { verifyAuth } from '@/lib/auth';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// GET: Fetch all designations (Protected with JWT)
export async function GET(request: Request) {
  // 1. Verify Authentication Token
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const designations = await prisma.designation.findMany({
      include: {
        company: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: designations });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch designations' },
      { status: 500 }
    );
  }
}

// POST: Add new designation (Protected with JWT)
export async function POST(request: Request) {
  // 1. Verify Authentication Token
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await request.json();
    const newDesignation = await prisma.designation.create({
      data: {
        title: body.title,
        description: body.description || null,
        companyId: body.companyId,
      },
    });

    return NextResponse.json({ success: true, data: newDesignation }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create designation' },
      { status: 500 }
    );
  }
}