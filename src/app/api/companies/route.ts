import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

// GET Single Company
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  try {
    const resolvedParams = await params;
    const company = await prisma.company.findUnique({
      where: {
        id: resolvedParams.id, // Number() hata diya gaya hai kyunki id String hai
      },
    });

    if (!company) {
      return NextResponse.json(
        { message: "Company not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(company);

  } catch (error) {
    return NextResponse.json(
      { message: "Failed." },
      { status: 500 }
    );
  }
}

// UPDATE Company
export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  try {
    const resolvedParams = await params;
    const body = await req.json();

    const company = await prisma.company.update({
      where: {
        id: resolvedParams.id,
      },
      data: body,
    });

    return NextResponse.json(company);

  } catch (error) {
    return NextResponse.json(
      { message: "Update failed." },
      { status: 500 }
    );
  }
}

// DELETE Company
export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  try {
    const resolvedParams = await params;

    const employeeCount = await prisma.employee.count({
      where: {
        companyId: resolvedParams.id,
      },
    });

    if (employeeCount > 0) {
      return NextResponse.json(
        {
          message: "Cannot delete company because employees exist.",
        },
        { status: 400 }
      );
    }

    await prisma.company.delete({
      where: {
        id: resolvedParams.id,
      },
    });

    return NextResponse.json({
      message: "Company deleted successfully.",
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Delete failed." },
      { status: 500 }
    );
  } 
}