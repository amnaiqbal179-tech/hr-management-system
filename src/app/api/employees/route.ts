import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

// GET: Fetch all employees (Protected with JWT)
export async function GET(request: Request) {
  // 1. Check authentication token
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const employees = await prisma.employee.findMany({
      include: {
        company: true,
        designation: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: employees });
  } catch (error) {
    console.error("Fetch employees error:", error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
}

// POST: Add new employee (Protected with JWT)
export async function POST(request: Request) {
  // 1. Check authentication token
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await request.json();

    // Basic validation
    if (!body.employeeCode || !body.firstName || !body.email) {
      return NextResponse.json(
        { success: false, message: 'Missing required employee fields' },
        { status: 400 }
      );
    }

    const newEmployee = await prisma.employee.create({
      data: {
        employeeCode: body.employeeCode,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        joiningDate: body.joiningDate ? new Date(body.joiningDate) : new Date(),
        status: body.status || 'ACTIVE',
        companyId: body.companyId,
        designationId: body.designationId,
        managerId: body.managerId || null,
      },
    });

    return NextResponse.json({ success: true, data: newEmployee }, { status: 201 });
  } catch (error: any) {
    console.error("Create employee error:", error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create employee' },
      { status: 500 }
    );
  }
}