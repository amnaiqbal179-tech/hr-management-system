import { NextResponse } from 'next/server';
// Agar prisma use karna ho:
// import { prisma } from '@/lib/prisma';

let dbDesignations = [
  { id: 1, sNo: 1, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ABS' },
  { id: 2, sNo: 2, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ACDET' },
  { id: 3, sNo: 3, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ABC' },
  { id: 4, sNo: 4, branchName: 'Nexus Innovations', department: 'Technology', designationName: 'Finance Officer' },
  { id: 5, sNo: 5, branchName: 'Nexus Innovations', department: 'Technology', designationName: 'UI/UX Designer' },
];

export async function GET() {
  try {
    // Database fetch (Prisma):
    // const designations = await prisma.designation.findMany();
    return NextResponse.json({ success: true, data: dbDesignations });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Database save (Prisma):
    /*
    const newDesig = await prisma.designation.create({
      data: { ...body }
    });
    */

    const newEntry = {
      id: Date.now(),
      sNo: dbDesignations.length + 1,
      ...body,
    };

    dbDesignations.unshift(newEntry);

    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}