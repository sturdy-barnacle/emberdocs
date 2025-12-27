/**
 * Server-side authentication functions
 * Supports Magic SDK magic links and dev token authentication
 */

import { Magic } from '@magic-sdk/admin';

export interface AuthResult {
  authenticated: boolean;
  method?: 'dev-token' | 'magic';
  email?: string;
  error?: string;
}

/**
 * Get Magic SDK admin instance (server-side only)
 * Returns null if Magic SDK is not configured
 */
function getMagicAdmin(): Magic | null {
  const secretKey = process.env.MAGIC_SECRET_KEY;
  if (!secretKey) {
    return null;
  }
  return new Magic(secretKey);
}

/**
 * Check if an email is in the allowed editors list
 */
export function isEmailAllowed(email: string): boolean {
  const allowedEditors = process.env.EMBERDOCS_ALLOWED_EDITORS;
  if (!allowedEditors) {
    return false;
  }

  const allowedList = allowedEditors
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.length > 0);

  return allowedList.includes(email.toLowerCase());
}

/**
 * Get user email from Magic session token
 */
export async function getUserEmailFromMagic(session: string): Promise<string | null> {
  try {
    const magic = getMagicAdmin();
    if (!magic) {
      return null;
    }

    const metadata = await magic.users.getMetadataByToken(session);
    return metadata.email || null;
  } catch (error) {
    console.warn('Failed to get user email from Magic session:', error);
    return null;
  }
}

/**
 * Validate Magic session token
 */
export async function validateMagicSession(session: string): Promise<{ valid: boolean; email?: string }> {
  try {
    const email = await getUserEmailFromMagic(session);
    if (!email) {
      return { valid: false };
    }

    // Check if email is in allowlist
    if (!isEmailAllowed(email)) {
      return { valid: false };
    }

    return { valid: true, email };
  } catch (error) {
    console.warn('Magic session validation failed:', error);
    return { valid: false };
  }
}

/**
 * Check dev token authentication
 */
export function checkDevToken(token: string | null): boolean {
  const devToken = process.env.EMBERDOCS_DEV_EDIT_TOKEN;
  if (!devToken) {
    return false;
  }
  return token === devToken;
}

/**
 * Main authentication check function
 * Checks both dev token and Magic session
 */
export async function checkAuth(request: Request): Promise<AuthResult> {
  // Check dev token first (simpler, faster)
  const devToken = request.headers.get('X-Dev-Edit-Token');
  if (devToken && checkDevToken(devToken)) {
    return {
      authenticated: true,
      method: 'dev-token',
    };
  }

  // Check Magic session
  const magicSession = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (magicSession) {
    const validation = await validateMagicSession(magicSession);
    if (validation.valid && validation.email) {
      return {
        authenticated: true,
        method: 'magic',
        email: validation.email,
      };
    }
  }

  return {
    authenticated: false,
    error: 'No valid authentication provided',
  };
}

