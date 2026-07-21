import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// GET: Fetch all designations with Company details and employee count
export async function GET() {
  try {
    const designations = await prisma.designation.findMany({
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: { employees: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ success: true, data: designations }, { status: 200 });
  } catch (error) {
    console.error('Error fetching designations:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch designations' }, { status: 500 });
  }
}

// POST: Create a new designation
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, companyId } = body;

    const newDesignation = await prisma.designation.create({
      data: {
        title,
        description,
        companyId,
      },
      include: {
        company: true,
      },
    });

    return NextResponse.json({ success: true, data: newDesignation }, { status: 201 });
  } catch (error) {
    console.error('Error creating designation:', error);
    return NextResponse.json({ success: false, error: 'Failed to create designation' }, { status: 500 });
  }
}