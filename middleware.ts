import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getIronSession } from "iron-session";
import { SessionData, sessionOptions } from "@/lib/session";

const PROTECTED_PATHS = ["/admin/dashboard", "/admin/products", "/admin/enquiries", "/admin/offers"];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path));

    if (isProtected) {
        const response = NextResponse.next();
        const session = await getIronSession<SessionData>(request, response, sessionOptions);

        if (!session.isLoggedIn) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
