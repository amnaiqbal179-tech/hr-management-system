import { NextRequest, NextResponse } from "next/server";
import { protectRoute } from "@/lib/guard";
import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

// GET Single Employee
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  const { error } = protectRoute(req);
  if (error) return error;

  try {
    const { id } = await params;

    const employee = await prisma.employee.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        company: true,
        designation: true,
        manager: true,
      },
    });

    if (!employee) {
      return NextResponse.json(
        { message: "Employee not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(employee);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed." },
      { status: 500 }
    );
  }
}

// UPDATE Employee
export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  const { error } = protectRoute(req);
  if (error) return error;

  try {
    const { id } = await params;
    const body = await req.json();

    const employee = await prisma.employee.update({
      where: {
        id: Number(id),
      },
      data: body,
    });

    return NextResponse.json(employee);
  } catch (error) {
    return NextResponse.json(
      { message: "Update failed." },
      { status: 500 }
    );
  }
}

// DELETE Employee
export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  const { error } = protectRoute(req);
  if (error) return error;

  try {
    const { id } = await params;

    await prisma.employee.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Employee deleted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Delete failed." },
      { status: 500 }
    );
  }
}