import { NextResponse } from 'next/server';

let dbEmployees = [
  { id: 'MZ-002', name: 'Hina Ali', email: 'hinaali@gmail.com', department: 'Amna company', designation: 'UI/UX Designer', mobile: '3766549223', doj: 'Jul 4, 2024' },
  { id: 'MZ-010', name: 'Areeba Murtaza', email: 'areeba@gmail.com', department: 'Nexus Innovations', designation: 'UI/UX Designer', mobile: '98765345', doj: 'Jul 1, 2026' },
  { id: 'MZ-014', name: 'Urwa Bilal', email: 'urwabilal99@gmail.com', department: 'TechCorp Global', designation: 'Finance Officer', mobile: '03126284056', doj: 'Jul 1, 2026' },
  { id: 'MZ-004', name: 'Sanam Iqbal', email: 'amnaiqbal179@gmail.com', department: 'TechCorp Global', designation: 'Finance Officer', mobile: '03126284056', doj: 'Jul 1, 2026' },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, data: dbEmployees });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newEntry = {
      id: `MZ-0${Math.floor(10 + Math.random() * 90)}`,
      ...body,
    };
    dbEmployees.unshift(newEntry);
    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}