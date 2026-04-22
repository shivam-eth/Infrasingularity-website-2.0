import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Permanent redirects for legacy / renamed routes
const REDIRECTS: Record<string, string> = {
  "/staking": "/validators",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const destination = REDIRECTS[pathname];

  if (destination) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    return NextResponse.redirect(url, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/staking"],
};
