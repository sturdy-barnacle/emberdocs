/**
 * Configuration constants for EmberDocs
 * Can be overridden via environment variables
 */

/**
 * Directory path where documentation markdown files are stored on disk
 * Default: 'docs/examples'
 * Override: Set EMBERDOCS_CONTENT_DIR environment variable
 */
export const EMBERDOCS_CONTENT_DIR = process.env.EMBERDOCS_CONTENT_DIR || 'docs/examples';

/**
 * URL route prefix where documentation pages are served
 * Default: '/docs'
 * Override: Set EMBERDOCS_BASE_ROUTE environment variable
 */
export const EMBERDOCS_BASE_ROUTE = process.env.EMBERDOCS_BASE_ROUTE || '/docs';

/**
 * Whether to show the marketing landing page on the root route
 * Default: false (root route redirects to documentation index)
 * Set to 'true' to show the EmberDocs framework marketing landing page
 */
export const EMBERDOCS_SHOW_LANDING = process.env.EMBERDOCS_SHOW_LANDING === 'true';

