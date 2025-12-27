'use client';

import { useState, FormEvent } from 'react';
import { useAuth } from './AuthProvider';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps): JSX.Element | null {
  const { loginWithMagic, loginWithDevToken, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [devToken, setDevToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'magic' | 'dev'>('magic');

  // Check which auth methods are available
  const hasMagic = !!process.env.NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY;
  const hasDevToken = process.env.NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING === 'true';

  if (!isOpen) {
    return null;
  }

  const handleMagicLogin = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await loginWithMagic(email);
      onSuccess?.();
      onClose();
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send magic link');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDevTokenLogin = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await loginWithDevToken(devToken);
      onSuccess?.();
      onClose();
      setDevToken('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to authenticate with dev token');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        className="bg-[var(--surface)] border border-[var(--border)] rounded-lg shadow-xl w-full max-w-md mx-4 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[var(--text)]">Login to Edit</h2>
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            aria-label="Close"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Tab selector */}
        {hasMagic && hasDevToken && (
          <div className="flex gap-2 mb-4 border-b border-[var(--border)]">
            <button
              onClick={() => setActiveTab('magic')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'magic'
                  ? 'text-[var(--text)] border-b-2 border-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Magic Link
            </button>
            <button
              onClick={() => setActiveTab('dev')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'dev'
                  ? 'text-[var(--text)] border-b-2 border-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Dev Token
            </button>
          </div>
        )}

        {/* Magic Link Login */}
        {activeTab === 'magic' && hasMagic && (
          <form onSubmit={handleMagicLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[var(--text)] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting || isLoading}
                className="w-full px-3 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-50"
                placeholder="your@email.com"
              />
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                We'll send you a magic link to sign in. Your email must be in the allowed editors list.
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-[var(--border)] rounded-md text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isLoading || !email}
                className="flex-1 px-4 py-2 bg-[var(--accent)] text-white rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Magic Link'}
              </button>
            </div>
          </form>
        )}

        {/* Dev Token Login */}
        {activeTab === 'dev' && hasDevToken && (
          <form onSubmit={handleDevTokenLogin} className="space-y-4">
            <div>
              <label
                htmlFor="dev-token"
                className="block text-sm font-medium text-[var(--text)] mb-2"
              >
                Development Token
              </label>
              <input
                id="dev-token"
                type="password"
                value={devToken}
                onChange={(e) => setDevToken(e.target.value)}
                required
                disabled={isSubmitting || isLoading}
                className="w-full px-3 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-50"
                placeholder="Enter dev token"
              />
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                For local development only. Set EMBERDOCS_DEV_EDIT_TOKEN in your .env.local file.
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-[var(--border)] rounded-md text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isLoading || !devToken}
                className="flex-1 px-4 py-2 bg-[var(--accent)] text-white rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Authenticating...' : 'Login'}
              </button>
            </div>
          </form>
        )}

        {/* No auth methods available */}
        {!hasMagic && !hasDevToken && (
          <div className="text-center py-8">
            <p className="text-[var(--text-muted)] mb-4">
              Authentication is not configured. Please set up Magic SDK or a dev token.
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[var(--border)] rounded-md text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

