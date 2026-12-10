import { NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  //   console.log(session, "from session");

  if (session) return NextResponse.next();
  //   console.log(request, "from request");
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/about", "/career", "/news/:path*"],
};
