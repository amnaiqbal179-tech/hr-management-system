import { NextResponse } from 'next/server';
// Agar prisma use karna ho:
// import { prisma } from '@/lib/prisma';

let dbProjects = [
  {
    id: 1,
    title: 'Mobile App Integration',
    description: 'Developing React Native cross-platform app sync',
    company: 'Nexus Innovations',
    status: 'IN_PROGRESS',
    startDate: '4/1/2026',
    deadline: '',
    teamMembers: '1 Members',
  },
  {
    id: 2,
    title: 'SaaS E-Commerce Redesign',
    description: 'Modernizing frontend layout using Next.js and Tailwind',
    company: 'Nexus Innovations',
    status: 'COMPLETED',
    startDate: '2/1/2026',
    deadline: '7/1/2026',
    teamMembers: '1 Members',
  },
  {
    id: 3,
    title: 'AI Analytics Dashboard',
    description: 'Building machine learning predictive models',
    company: 'TechCorp Global',
    status: 'PLANNED',
    startDate: '3/1/2026',
    deadline: '',
    teamMembers: '1 Members',
  },
];

export async function GET() {
  try {
    // Database fetch (Prisma):
    // const projects = await prisma.project.findMany();
    return NextResponse.json({ success: true, data: dbProjects });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Database save (Prisma):
    /*
    const newProj = await prisma.project.create({
      data: { ...body }
    });
    */

    const newEntry = {
      id: Date.now(),
      ...body,
    };

    dbProjects.unshift(newEntry);

    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}