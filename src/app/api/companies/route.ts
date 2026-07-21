import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// GET: Fetch all companies
export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      include: {
        _count: {
          select: { employees: true, projects: true, designations: true },
        },
      },
    });
    return NextResponse.json({ success: true, data: companies }, { status: 200 });
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch companies' }, { status: 500 });
  }
}

// POST: Create a new company
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, address, website, status } = body;

    const newCompany = await prisma.company.create({
      data: {
        name,
        email,
        phone,
        address,
        website,
        status: status ?? true,
      },
    });

    return NextResponse.json({ success: true, data: newCompany }, { status: 201 });
  } catch (error) {
    console.error('Error creating company:', error);
    return NextResponse.json({ success: false, error: 'Failed to create company' }, { status: 500 });
  }
}