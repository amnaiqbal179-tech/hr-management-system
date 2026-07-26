import { NextResponse } from 'next/server';
// Agar aapke paas prisma client configured hai:
// import { prisma } from '@/lib/prisma';

// Temporary memory store jab tak database model fully active ho (agar prisma schema me model baki ho)
let dbCompanies = [
  {
    id: 1,
    name: 'TechCorp Global',
    email: 'contact@techcorp.com',
    phone: '+1-202-555-0143',
    location: 'New York, USA',
    website: 'https://techcorp.com',
    employees: 45,
    projects: 8,
    roles: 6,
  },
  {
    id: 2,
    name: 'Nexus Innovations',
    email: 'info@nexusinno.com',
    phone: '+44-20-7946-0921',
    location: 'London, UK',
    website: 'https://nexusinno.com',
    employees: 30,
    projects: 5,
    roles: 4,
  },
];

export async function GET() {
  try {
    // Database se fetch karne ke liye (Prisma):
    // const companies = await prisma.company.findMany();
    return NextResponse.json({ success: true, data: dbCompanies });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Database mein save karne ke liye (Prisma):
    /*
    const newComp = await prisma.company.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        location: body.location,
        website: body.website,
      }
    });
    */

    const newEntry = {
      id: Date.now(),
      ...body,
      employees: 0,
      projects: 0,
      roles: 0,
    };

    dbCompanies.unshift(newEntry);

    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}