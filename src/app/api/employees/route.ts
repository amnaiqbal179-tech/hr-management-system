import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// GET: Fetch all employees with Company, Designation, and Manager details
export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        company: true,
        designation: true,
        manager: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            employeeCode: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ success: true, data: employees }, { status: 200 });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch employees' }, { status: 500 });
  }
}

// POST: Register a new employee
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      employeeCode,
      firstName,
      lastName,
      email,
      phone,
      address,
      joiningDate,
      status,
      companyId,
      designationId,
      managerId,
    } = body;

    const newEmployee = await prisma.employee.create({
      data: {
        employeeCode,
        firstName,
        lastName,
        email,
        phone,
        address,
        joiningDate: new Date(joiningDate),
        status: status ?? 'ACTIVE',
        companyId,
        designationId,
        managerId: managerId || null,
      },
      include: {
        company: true,
        designation: true,
      },
    });

    return NextResponse.json({ success: true, data: newEmployee }, { status: 201 });
  } catch (error) {
    console.error('Error creating employee:', error);
    return NextResponse.json({ success: false, error: 'Failed to create employee' }, { status: 500 });
  }
}