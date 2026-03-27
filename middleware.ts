import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("sira_token")?.value;
  const userCookie = req.cookies.get("sira_user")?.value;
  const { pathname } = req.nextUrl;

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isSalesPage = pathname.startsWith("/sales");
  const isMyUnitsPage = pathname.startsWith("/my-units");
  const isOperationsPage = pathname.startsWith("/operations");

  // Not logged in — redirect to login
  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Already logged in — redirect away from auth pages
  if (token && isAuthPage) {
    const role = userCookie ? JSON.parse(decodeURIComponent(userCookie)).role : "sales";
    return NextResponse.redirect(
      new URL(role === "operations" || role === "admin" ? "/operations" : "/sales", req.url)
    );
  }

  // Role-based protection
  if (token && userCookie) {
    const role = JSON.parse(decodeURIComponent(userCookie)).role;

    if ((isSalesPage || isMyUnitsPage) && (role === "operations")) {
      return NextResponse.redirect(new URL("/operations", req.url));
    }

    if (isOperationsPage && role === "sales") {
      return NextResponse.redirect(new URL("/sales", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/sales/:path*", "/my-units/:path*", "/operations/:path*", "/login", "/signup"],
};
