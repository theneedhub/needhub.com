import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname } = request.nextUrl;

  // Protected routes
  const protectedPaths = [
    "/checkout",
    "/cart",
    "/wishlist",
    "/my-account",
    "/my-orders",
  ];

  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  // If the user is NOT logged in and tries to access a protected page
  if (!token && isProtected) {
    const redirectUrl = new URL("/sign-in", request.url);
    redirectUrl.searchParams.set("callbackUrl", pathname); // ✅ Always redirect to the intended page
    return NextResponse.redirect(redirectUrl);
  }
  return NextResponse.next();
}

//Add this at the bottom of middleware.ts
export const config = {
  matcher: ["/checkout", "/cart", "/my-account", "/wishlist", "/my-orders"],
};
