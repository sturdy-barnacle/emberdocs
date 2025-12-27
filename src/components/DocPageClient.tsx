'use client';

import { useState } from 'react';
import { useAuth } from './AuthProvider';
import { FrontmatterEditor } from './FrontmatterEditor';
import { LoginModal } from './LoginModal';

interface DocPageClientProps {
  slug: string;
  initialFrontmatter: Record<string, any>;
  onSaveSuccess?: () => void;
}

export function DocPageClient({ slug, initialFrontmatter, onSaveSuccess }: DocPageClientProps): JSX.Element | null {
  const { isAuthenticated, isLoading, getAuthHeader, email } = useAuth();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [frontmatter, setFrontmatter] = useState(initialFrontmatter);

  // Check if editing is enabled and auth is configured (client-side check)
  const hasAuth = typeof window !== 'undefined' && 
    process.env.NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING === 'true' && (
      !!process.env.NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY ||
      !!process.env.EMBERDOCS_DEV_EDIT_TOKEN
    );

  if (!hasAuth) {
    return null; // Don't show edit button if auth isn't configured
  }

  const handleEditClick = (): void => {
    if (isAuthenticated) {
      setIsEditorOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleSave = async (updatedFrontmatter: Record<string, any>): Promise<void> => {
    const authHeader = await getAuthHeader();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add auth header
    if (authHeader) {
      // Check if it's a dev token (simple string) or Magic token (JWT)
      if (authHeader.length < 100) {
        // Likely a dev token
        headers['X-Dev-Edit-Token'] = authHeader;
      } else {
        // Likely a Magic JWT token
        headers['Authorization'] = `Bearer ${authHeader}`;
      }
    }

    const response = await fetch(`/api/docs/${slug}/frontmatter`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ frontmatter: updatedFrontmatter }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save frontmatter');
    }

    setFrontmatter(updatedFrontmatter);
    onSaveSuccess?.();
    // Reload page to show updated content
    window.location.reload();
  };

  const handleLoginSuccess = (): void => {
    setIsLoginOpen(false);
    setIsEditorOpen(true);
  };

  return (
    <>
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={handleEditClick}
          disabled={isLoading}
          className="px-4 py-2 bg-[var(--accent)] text-white rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {isLoading ? 'Loading...' : isAuthenticated ? 'Edit Metadata' : 'Login to Edit'}
        </button>
        {isAuthenticated && email && (
          <span className="text-sm text-[var(--text-muted)]">
            Logged in as {email}
          </span>
        )}
      </div>

      <FrontmatterEditor
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        initialFrontmatter={frontmatter}
        onSave={handleSave}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}

