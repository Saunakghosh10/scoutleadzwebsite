// A simple authentication utility for demo purposes
// In a real application, you would use a proper authentication library

import { User as NextAuthUser } from 'next-auth';
import { findUserByEmail, createUser } from './db/models/user';

// Extend the NextAuthUser interface to include our custom fields
interface ExtendedUser extends NextAuthUser {
  first_name?: string;
  last_name?: string;
  role?: string;
}

// Store user in memory for demo purposes
// In a real app, you would use cookies/localStorage with proper encryption
let currentUser: ExtendedUser | null = null;

// Helper function to set user in cookie
function setUserCookie(user: ExtendedUser | null) {
  if (typeof window !== 'undefined') {
    if (user) {
      // Set session cookie (30 days expiry)
      document.cookie = `user_session=${JSON.stringify(user)}; path=/; max-age=2592000; SameSite=Lax`;
    } else {
      // Clear the cookie by setting expiry in the past
      document.cookie = 'user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
    }
  }
}

// Helper function to get user from cookie
function getUserFromCookie(): ExtendedUser | null {
  if (typeof window !== 'undefined') {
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
  }
  return null;
}

export async function signIn(provider: string, credentials: any): Promise<{ error?: string }> {
  // Demo implementation for credentials provider
  if (provider === 'credentials') {
    const { email, name } = credentials;
    
    // Simple validation
    if (!email) {
      return { error: 'Email is required' };
    }
    
    try {
      // Split name into first_name and last_name if provided
      let firstName = name;
      let lastName = '';
      if (name && name.includes(' ')) {
        const nameParts = name.split(' ');
        firstName = nameParts[0];
        lastName = nameParts.slice(1).join(' ');
      }
      
      // Check if it's a demo account
      if (email === 'user@example.com') {
        // Create a user object with name if provided
        currentUser = {
          id: '1',
          first_name: firstName || 'User',
          last_name: lastName || '',
          email: 'user@example.com',
          role: 'user',
        };
        
        // Store in both sessionStorage and cookie for persistence
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('user', JSON.stringify(currentUser));
          setUserCookie(currentUser);
        }
        
        return {};
      }
      
      // Find user by email (without password verification)
      const user = await findUserByEmail(email);
      
      if (user) {
        // Create a session user from DB user
        currentUser = {
          id: user.id || '0',
          first_name: user.first_name || 'User',
          last_name: user.last_name || '',
          email: user.email,
          role: user.flow_type || 'vendor',
        };
        
        // Store in both sessionStorage and cookie for persistence
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('user', JSON.stringify(currentUser));
          setUserCookie(currentUser);
        }
        
        return {};
      }
      
      return { error: 'User not found' };
    } catch (error) {
      console.error('Error during sign in:', error);
      return { error: 'An error occurred during sign in' };
    }
  }
  
  return { error: 'Unsupported provider' };
}

export async function signOut(options?: { redirectTo?: string }): Promise<void> {
  currentUser = null;
  
  // Clear session storage and cookies
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('user');
    setUserCookie(null);
    
    // Handle redirect if provided
    if (options?.redirectTo) {
      window.location.href = options.redirectTo;
    }
  }
}

export function getSession(): { user: ExtendedUser | null } | null {
  // Check memory first
  if (currentUser) {
    return { user: currentUser };
  }
  
  // Try to get from cookie first, then sessionStorage
  if (typeof window !== 'undefined') {
    // Check cookie
    const cookieUser = getUserFromCookie();
    if (cookieUser) {
      currentUser = cookieUser;
      return { user: currentUser };
    }
    
    // Fall back to sessionStorage
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      try {
        currentUser = JSON.parse(storedUser);
        // Also set the cookie while we're at it
        setUserCookie(currentUser);
        return { user: currentUser };
      } catch (e) {
        // Handle parsing error
        console.error('Failed to parse stored user', e);
      }
    }
  }
  
  return { user: null };
}

// Simple middleware-like function for route protection
export function requireAuth(callback: () => boolean): boolean {
  const session = getSession();
  const isAuthenticated = !!session?.user;
  
  return callback() && isAuthenticated;
} 