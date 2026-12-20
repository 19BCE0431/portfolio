import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  // Cron endpoints authenticate their own requests and run from Vercel regions.
  if (request.nextUrl.pathname.startsWith("/api/cron/")) {
    return NextResponse.next();
  }

  if (process.env.VERCEL && request.headers.get("x-vercel-ip-country") !== "IN") {
    return new NextResponse("This site is available only in India.", {
      status: 403,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  return NextResponse.next();
}
