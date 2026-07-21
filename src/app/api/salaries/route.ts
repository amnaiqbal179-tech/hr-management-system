import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// GET: Fetch all salary records with Employee and Company details
export async function GET() {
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

// POST: Create/Calculate a new salary record
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { employeeId, companyId, month, year, basicSalary, allowances, bonus, deductions, paymentStatus } = body;

    // Automatic backend netSalary calculation rule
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