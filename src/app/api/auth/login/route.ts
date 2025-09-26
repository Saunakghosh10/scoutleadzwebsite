import { NextResponse } from 'next/server';
import { findUserByEmail } from '@/db/models/user';

export async function POST(req: Request) {
  try {
    // Parse request body
    const body = await req.json();
    const { email, redirectTo, name } = body;
    
    // Validate required fields
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }
    
    // Create response object that we'll use to set cookies
    let sessionUser;
    
    // Handle demo account
    if (email === 'user@example.com') {
      // Set a demo user, but use the provided name if available
      sessionUser = {
        id: '1',
        first_name: name?.split(' ')[0] || 'Demo',
        last_name: name?.split(' ').slice(1).join(' ') || 'User',
        email: 'user@example.com',
        role: 'user',
      };
    } else {
      // Find user by email without password verification
      const user = await findUserByEmail(email);
      
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 401 }
        );
      }
      
      // Format user for session
      sessionUser = {
        id: user.id || '0',
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email,
        role: user.flow_type || 'vendor',
      };
    }
    
    // Create response with user data
    const response = NextResponse.json({
      success: true,
      redirectTo: redirectTo || '/dashboard',
      user: sessionUser
    });
    
    // Set the cookie in the response
    response.cookies.set({
      name: 'user_session',
      value: JSON.stringify(sessionUser),
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
    
    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
} 