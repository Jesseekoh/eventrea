import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL;
const protectedPaths = ['/dashboard', '/home', '/create'];

async function tryRefresh(refreshToken: string){
  try {
    const res = await fetch(`${BACKEND_URL}/auth/refresh`, {
      method: 'POST',
      body: JSON.stringify({}),
      headers: {
        'Content-Type': 'application/json',
        Cookie: `Refresh=${refreshToken}`,
      },
    });

    if (res.ok) return {status: "success", res}
    if (res.status === 401) {
      return {status: "invalid"}
    }
    return {status: "unreachable"}
    // return res.ok ? res : null;
  } catch (err) {
    return { status: 'unreachable' };

  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get('Authentication')?.value;
  const refreshToken = request.cookies.get('Refresh')?.value;

  const isProtected = protectedPaths.includes(pathname);
  const isRoot = pathname === '/';

  if (accessToken) {
    if (isRoot) return NextResponse.redirect(new URL('/home', request.url));
    return NextResponse.next();
  }

  if (refreshToken) {
    const refreshOutcome = await tryRefresh(refreshToken);
    // const refreshRes = await tryRefresh(refreshToken);

    if (refreshOutcome?.status == "success") {
      const redirectUrl = isRoot
        ? new URL('/home', request.url)
        : request.nextUrl;
      const response = NextResponse.redirect(redirectUrl);

      // Forward new cookies from NestJS to the browser
      const setCookies =
        refreshOutcome.res!.headers.getSetCookie?.() ??
        (refreshOutcome.res!.headers.get('set-cookie')
          ? [refreshOutcome.res!.headers.get('set-cookie')!]
          : []);

      // console.log('[proxy] forwarding cookies:', setCookies);

      setCookies.forEach((cookie) => {
        response.headers.append('set-cookie', cookie);
      });

      return response;
    }

    // Refresh failed

    const response = isProtected
      ? NextResponse.redirect(
          new URL(
            `/signin?callbackUrl=${encodeURIComponent(pathname)}`,
            request.url,
          ),
        )
      : NextResponse.next();
    response.cookies.delete('Refresh');
    return response;
  }

  if (isProtected) {
    return NextResponse.redirect(
      new URL(
        `/signin?callbackUrl=${encodeURIComponent(pathname)}`,
        request.url,
      ),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
