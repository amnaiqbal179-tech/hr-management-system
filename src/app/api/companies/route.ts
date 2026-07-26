import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET All Companies
export async function GET(req: NextRequest) {
  try {
    const companies = await prisma.company.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(companies, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch companies." },
      { status: 500 }
    );
  }
}

// POST Create Company
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const company = await prisma.company.create({
      data: body,
    });
    return NextResponse.json(company, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create company." },
      { status: 500 }
    );
  }
}