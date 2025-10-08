import { verifyToken } from '@/lib/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  if (
    req.nextUrl.pathname.startsWith('/signin') ||
    req.nextUrl.pathname.startsWith('/signup')
  ) {
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }

    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL('/signin', req.url));
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    const response = NextResponse.redirect(new URL('/signin', req.url));
    response.cookies.delete('token');
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/product/:path*'],
};
