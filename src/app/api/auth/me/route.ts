import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: "Authentication required" }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    
    // Yahan await lagaya hai kyunki verifyToken async function hai
    const decoded = (await verifyToken(req)) as { userId: string } | null;

    if (!decoded || !decoded.userId) {
      return NextResponse.json({ message: "Invalid or expired token" }, { status: 401 });
    }

    // Fetch user and ensure they exist and are active
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ message: "User not found or inactive" }, { status: 401 });
    }

    return NextResponse.json({ user }, { status: 200 });

  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}