import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: {
    id: string;
  };
}

// GET Single Company
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  try {
    const company = await prisma.company.findUnique({
      where: {
        id: Number(params.id),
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
    const body = await req.json();

    const company = await prisma.company.update({
      where: {
        id: Number(params.id),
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

    const employeeCount = await prisma.employee.count({
      where: {
        companyId: Number(params.id),
      },
    });

    if (employeeCount > 0) {
      return NextResponse.json(
        {
          message:
            "Cannot delete company because employees exist.",
        },
        { status: 400 }
      );
    }

    await prisma.company.delete({
      where: {
        id: Number(params.id),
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