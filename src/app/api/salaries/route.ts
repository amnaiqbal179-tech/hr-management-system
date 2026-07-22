import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

// GET: Fetch all salary records with Employee and Company details (Protected)
export async function GET(request: Request) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const salaries = await prisma.salary.findMany({
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: [
        { year: 'desc' },
        { month: 'desc' },
      ],
    });

    return NextResponse.json({ success: true, data: salaries }, { status: 200 });
  } catch (error) {
    console.error('Error fetching salaries:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch salaries' }, { status: 500 });
  }
}

// POST: Create/Calculate a new salary record (Protected)
export async function POST(request: Request) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json(
      { success: false, message: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await request.json();
    const { employeeId, companyId, month, year, basicSalary, allowances, bonus, deductions, paymentStatus } = body;

    if (!employeeId || !companyId || !month || !year || !basicSalary) {
      return NextResponse.json({ success: false, message: 'Missing required salary fields' }, { status: 400 });
    }

    const parsedBasic = Number(basicSalary) || 0;
    const parsedAllowances = Number(allowances) || 0;
    const parsedBonus = Number(bonus) || 0;
    const parsedDeductions = Number(deductions) || 0;
    
    const netSalary = parsedBasic + parsedAllowances + parsedBonus - parsedDeductions;

    const newSalary = await prisma.salary.create({
      data: {
        employeeId,
        companyId,
        month: Number(month),
        year: Number(year),
        basicSalary: parsedBasic,
        allowances: parsedAllowances,
        bonus: parsedBonus,
        deductions: parsedDeductions,
        netSalary,
        paymentStatus: paymentStatus ?? 'PENDING',
        paidAt: paymentStatus === 'PAID' ? new Date() : null,
      },
      include: {
        employee: true,
        company: true,
      },
    });

    return NextResponse.json({ success: true, data: newSalary }, { status: 201 });
  } catch (error) {
    console.error('Error creating salary record:', error);
    return NextResponse.json({ success: false, error: 'Failed to create salary record' }, { status: 500 });
  }
}