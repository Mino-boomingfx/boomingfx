import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Old spam pages from the previous WordPress site lived under /shop/.
// Return 410 Gone so Google permanently drops them.
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/shop")) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/shop/:path*", "/shop"],
};
