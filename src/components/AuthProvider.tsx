'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Magic } from 'magic-sdk';

interface AuthContextType {
  isAuthenticated: boolean;
  email: string | null;
  isLoading: boolean;
  loginWithMagic: (email: string) => Promise<void>;
  loginWithDevToken: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  getAuthHeader: () => Promise<string | null>;
  magic: Magic | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [magic, setMagic] = useState<Magic | null>(null);
  const [devToken, setDevToken] = useState<string | null>(null);

  // Initialize Magic SDK on client side
  useEffect(() => {
    const publishableKey = process.env.NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY;
    if (publishableKey) {
      const magicInstance = new Magic(publishableKey);
      setMagic(magicInstance);
      
      // Store magic instance globally for API calls
      if (typeof window !== 'undefined') {
        (window as any).magic = magicInstance;
      }

      // Check if user is already logged in
      magicInstance.user.isLoggedIn().then((loggedIn) => {
        if (loggedIn) {
          magicInstance.user.getInfo().then((info) => {
            setIsAuthenticated(true);
            setEmail(info.email || null);
            setIsLoading(false);
          });
        } else {
          setIsLoading(false);
        }
      });
    } else {
      setIsLoading(false);
    }

    // Check for stored dev token
    const storedToken = localStorage.getItem('emberdocs_dev_token');
    if (storedToken) {
      setDevToken(storedToken);
      setIsAuthenticated(true);
      setIsLoading(false);
    }
  }, []);

  const loginWithMagic = async (emailInput: string): Promise<void> => {
    if (!magic) {
      throw new Error('Magic SDK not configured');
    }

    try {
      // Check if email is in allowlist (client-side check, server will verify)
      const didToken = await magic.auth.loginWithMagicLink({ email: emailInput });
      if (didToken) {
        const userInfo = await magic.user.getInfo();
        setIsAuthenticated(true);
        setEmail(userInfo.email || null);
      }
    } catch (error) {
      console.error('Magic login failed:', error);
      throw error;
    }
  };

  const loginWithDevToken = async (token: string): Promise<void> => {
    // Store token in localStorage
    localStorage.setItem('emberdocs_dev_token', token);
    setDevToken(token);
    setIsAuthenticated(true);
    setEmail(null); // Dev token doesn't have email
  };

  const logout = async (): Promise<void> => {
    if (magic) {
      await magic.user.logout();
    }
    localStorage.removeItem('emberdocs_dev_token');
    setDevToken(null);
    setIsAuthenticated(false);
    setEmail(null);
  };

  const getAuthHeader = async (): Promise<string | null> => {
    if (devToken) {
      return devToken;
    }
    // For Magic, get the token from Magic SDK
    if (magic) {
      try {
        const token = await magic.user.getIdToken();
        return token || null;
      } catch (error) {
        console.error('Failed to get Magic token:', error);
        return null;
      }
    }
    return null;
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        email,
        isLoading,
        loginWithMagic,
        loginWithDevToken,
        logout,
        getAuthHeader,
        magic,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

