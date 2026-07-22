import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, JwtPayload } from './auth';

export function protectRoute(req: NextRequest): { user: JwtPayload | null; error: NextResponse | null } {
  const authHeader = req.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      user: null,
      error: NextResponse.json({ message: "Authentication required" }, { status: 401 }),
    };
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return {
      user: null,
      error: NextResponse.json({ message: "Authentication required" }, { status: 401 }),
    };
  }

  return { user: decoded, error: null };
}