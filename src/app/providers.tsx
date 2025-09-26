'use client';

import { ReactNode, createContext, useState, useEffect, useContext } from "react";
import { getUserFromCookie, logoutUser, SessionUser } from "@/auth/client";

// Define a type for our auth context
type AuthContextType = {
  user: SessionUser | null;
  loading: boolean;
  logout: () => Promise<void>;
};

// Create the Auth context
const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
});

// Hook to use the auth context
export const useAuth = () => useContext(AuthContext);

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Initialize auth state on component mount
  useEffect(() => {
    const checkSession = () => {
      // Get user from session cookie
      const userFromCookie = getUserFromCookie();
      setUser(userFromCookie);
      setLoading(false);
    };
    
    // Check auth state initially
    checkSession();
    
    // Set up a periodic check for auth state changes
    const interval = setInterval(checkSession, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Logout function
  const logout = async () => {
    try {
      await logoutUser();
      
      // Clear user state
      setUser(null);
      
      // Redirect to home page
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
} 