import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

// Don't apply middleware - using layout-level protection instead
export const config = {
  matcher: [],
};
