// We're using a client-side only approach for authentication
// This file is kept as a placeholder for future server-side auth integration

import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Get the URL
  const url = new URL(request.url);
  const callbackUrl = url.searchParams.get('callbackUrl');
  
  // Try to extract name from cookie or query parameters
  const nameParam = url.searchParams.get('name') || '';
  
  // If this contains a register URL, redirect to the final step
  if (callbackUrl && callbackUrl.includes('register')) {
    // Use relative URL to avoid hardcoded localhost references
    const redirectUrl = new URL(`/register?step=finalStep&name=${encodeURIComponent(nameParam)}`, url.origin);
    return NextResponse.redirect(redirectUrl);
  }
  
  // Otherwise return providers info
  return NextResponse.json({ 
    providers: ['credentials'],
    csrfToken: '123456' // Mock token
  });
}

export async function POST(req: Request) {
  // Extract URL and request body
  const url = new URL(req.url);
  const callbackUrl = url.searchParams.get('callbackUrl');
  
  // Read request body if needed
  let body;
  let userName = '';
  try {
    body = await req.json();
    // Try to extract name from the request body
    userName = body.name || '';
    console.log("POST request body:", body);
    console.log("Extracted userName:", userName);
  } catch {
    body = {};
  }
  
  // For callbackUrl containing 'register', we'll handle it differently
  if (callbackUrl && callbackUrl.includes('register')) {
    // Instead of redirecting, return JSON response
    return NextResponse.json({
      ok: true,
      userName: userName,
      url: callbackUrl
    });
  }
  
  // For demo purposes, return success response
  return NextResponse.json({
    ok: true,
    url: callbackUrl || '/dashboard'
  });
} 