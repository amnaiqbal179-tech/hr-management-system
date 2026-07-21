import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

// GET Single Designation
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const designation = await prisma.designation.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        company: true,
      },
    });

    if (!designation) {
      return NextResponse.json(
        { message: "Designation not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(designation);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed." },
      { status: 500 }
    );
  }
}

// UPDATE Designation
export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const designation = await prisma.designation.update({
      where: {
        id: Number(id),
      },
      data: body,
    });

    return NextResponse.json(designation);
  } catch (error) {
    return NextResponse.json(
      { message: "Update failed." },
      { status: 500 }
    );
  }
}

// DELETE Designation
export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    await prisma.designation.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Designation deleted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Delete failed." },
      { status: 500 }
    );
  }
}