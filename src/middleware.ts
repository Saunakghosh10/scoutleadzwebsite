import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { BASE_URL } from '@/auth/client';

// Define which routes should be protected
const protectedRoutes = [
  '/dashboard',
  '/account',
  '/settings',
];

// Define which routes are public and don't need session validation
const publicAuthRoutes = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
];

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  
  // Check for authentication callback
  if (pathname.startsWith('/api/auth/callback')) {
    try {
      // Get cookies to check if user is logged in
      const cookies = request.cookies;
      const userSessionCookie = cookies.get('user_session');
      
      // Get callback URL from search params
      const callbackUrl = new URL(request.url).searchParams.get('callbackUrl');
      
      // If callback URL contains 'register' and we have a user session,
      // redirect to the finalStep with the user's name
      if (callbackUrl && callbackUrl.includes('register') && userSessionCookie) {
        // Parse the user session to get the name
        let userName = '';
        try {
          const userSession = JSON.parse(userSessionCookie.value);
          userName = userSession.name || '';
        } catch (error) {
          console.error('Error parsing user session:', error);
        }
        
        // Redirect to the registration final step with the name
        // Commenting out the redirection that's causing the issue
        // const redirectUrl = new URL(`/register?step=finalStep&name=${encodeURIComponent(userName)}`, request.url);
        // return NextResponse.redirect(redirectUrl);
        
        // Just continue with the request instead of redirecting
        return NextResponse.next();
      }
    } catch (error) {
      console.error('Error in auth callback middleware:', error);
    }
  }
  
  // Check if it's a protected route
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
  
  if (!isProtectedRoute) {
    return NextResponse.next();
  }
  
  // Get cookies to check if user is logged in
  const cookies = request.cookies;
  const userSessionCookie = cookies.get('user_session');
  
  // If no user session, redirect to login
  if (!userSessionCookie) {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', pathname + search);
    return NextResponse.redirect(url);
  }
  
  // User is authenticated, proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public folder)
     * - images (public images folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|public|images).*)',
    '/api/auth/callback/:path*',
  ],
}; 