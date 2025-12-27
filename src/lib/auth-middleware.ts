/**
 * Unified authentication middleware
 * Provides a single interface for checking authentication status
 */

import { checkAuth, type AuthResult } from './auth';

/**
 * Middleware function to check authentication
 * Can be used in API routes or server components
 */
export async function requireAuth(request: Request): Promise<AuthResult> {
  return await checkAuth(request);
}

/**
 * Check if authentication is configured
 * Returns true if either dev token or Magic SDK is set up
 */
export function isAuthConfigured(): boolean {
  const hasDevToken = !!process.env.EMBERDOCS_DEV_EDIT_TOKEN;
  const hasMagic = !!(process.env.MAGIC_SECRET_KEY && process.env.MAGIC_PUBLISHABLE_KEY);
  return hasDevToken || hasMagic;
}

/**
 * Check if Magic SDK is configured
 */
export function isMagicConfigured(): boolean {
  return !!(process.env.MAGIC_SECRET_KEY && process.env.MAGIC_PUBLISHABLE_KEY);
}

/**
 * Check if dev token auth is configured
 */
export function isDevTokenConfigured(): boolean {
  return !!process.env.EMBERDOCS_DEV_EDIT_TOKEN;
}

