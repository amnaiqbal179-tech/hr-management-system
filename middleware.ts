import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('hr_access_token')?.value || request.cookies.get('hr_token')?.value;
  const { pathname } = request.nextUrl;

  const isProtectedPath = 
    pathname.startsWith('/dashboard') || 
    pathname.startsWith('/employees') || 
    pathname.startsWith('/designations') || 
    pathname.startsWith('/companies') || 
    pathname.startsWith('/projects');

  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/employees/:path*', 
    '/designations/:path*', 
    '/companies/:path*', 
    '/projects/:path*'
  ],
};