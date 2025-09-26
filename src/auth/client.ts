// Client-side auth utilities
'use client';

// Add this at the top of the file to get base URL
export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://scoutleadz.com';

// Type definition for user from session
export interface SessionUser {
  id: string;
  first_name?: string | null;
  last_name?: string | null;
  email?: string | null;
  role?: string;
}

/**
 * Set user in cookie
 */
export function setUserCookie(user: SessionUser | null) {
  if (user) {
    // Set session cookie (30 days expiry)
    document.cookie = `user_session=${JSON.stringify(user)}; path=/; max-age=2592000; SameSite=Lax`;
  } else {
    // Clear the cookie by setting expiry in the past
    document.cookie = 'user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
  }
}

/**
 * Get user from cookie
 */
export function getUserFromCookie(): SessionUser | null {
  const cookies = document.cookie.split(';');
  const sessionCookie = cookies.find(c => c.trim().startsWith('user_session='));
  
  if (sessionCookie) {
    try {
      const sessionData = sessionCookie.split('=')[1];
      return JSON.parse(decodeURIComponent(sessionData));
    } catch (e) {
      console.error('Failed to parse session cookie', e);
    }
  }
  return null;
}

/**
 * Client-side login function
 */
export async function loginUser(email: string, password?: string, redirectTo?: string, name?: string): Promise<{ error?: string, user?: SessionUser }> {
  try {
    // Use relative URLs instead of absolute
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        redirectTo,
        name,
      }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Login failed' };
    }
    
    return { user: data.user };
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'An error occurred during login' };
  }
}

/**
 * Client-side logout function
 */
export async function logoutUser(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    // Clear user from cookie
    setUserCookie(null);
  } catch (error) {
    console.error('Logout error:', error);
  }
}

/**
 * Client-side registration function
 */
export async function registerUser(userData: {
  name?: string;
  email: string;
  phoneNumber?: string;
  userType?: string;
  first_name?: string;
  last_name?: string;
  flow_type?: string;
  linkedin?: string;
  company_name?: string;
  website?: string;
  offerings?: string;
  requirement_description?: string;
  budget?: string;
  industry?: string;
}): Promise<{ error?: string, user?: any }> {
  try {
    // Split name into first_name and last_name if provided
    let firstName = userData.first_name || userData.name;
    let lastName = userData.last_name || '';
    if (!userData.first_name && userData.name && userData.name.includes(' ')) {
      const nameParts = userData.name.split(' ');
      firstName = nameParts[0];
      lastName = nameParts.slice(1).join(' ');
    }

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...userData,
        first_name: firstName,
        last_name: lastName,
        linkedin: userData.linkedin,
        offerings: userData.offerings,
        requirement_description: userData.requirement_description,
        budget: userData.budget,
        industry: userData.industry
      }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Registration failed' };
    }
    
    return { user: data };
  } catch (error) {
    console.error('Registration error:', error);
    return { error: 'An error occurred during registration' };
  }
}

/**
 * Get current user session
 */
export function getSession(): { user: SessionUser | null } {
  // Try to get from cookie
  const user = getUserFromCookie();
  return { user };
} 