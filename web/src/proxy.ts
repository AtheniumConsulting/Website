import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Old WordPress page numbers, rows 21 to 27 of the Redirect Map (tracker T131, issue 45).
// They arrive as /?page_id=1686 and go to the home page without the query.
const OLD_PAGE_IDS = ["1686", "956", "959", "1582", "965", "961", "1541"];

export function proxy(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("page_id");
  if (id && OLD_PAGE_IDS.includes(id)) {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
