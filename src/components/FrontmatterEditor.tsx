'use client';

import { useState, useEffect, FormEvent } from 'react';
import { FRONTMATTER_FIELDS, type FrontmatterField, validateFrontmatter } from '@/lib/frontmatter-schema';
import { frontmatterToYaml, yamlToFrontmatter } from '@/lib/frontmatter-utils';
import { generateSlug } from '@/lib/content';

interface FrontmatterEditorProps {
  isOpen: boolean;
  onClose: () => void;
  initialFrontmatter: Record<string, any>;
  onSave: (frontmatter: Record<string, any>) => Promise<void>;
}

export function FrontmatterEditor({
  isOpen,
  onClose,
  initialFrontmatter,
  onSave,
}: FrontmatterEditorProps): JSX.Element | null {
  const [frontmatter, setFrontmatter] = useState<Record<string, any>>(initialFrontmatter);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'form' | 'yaml'>('form');
  const [showFieldDiscovery, setShowFieldDiscovery] = useState(false);

  // Reset form when modal opens or initialFrontmatter changes
  useEffect(() => {
    if (isOpen) {
      setFrontmatter(initialFrontmatter);
      setErrors({});
      setActiveTab('form');
    }
  }, [isOpen, initialFrontmatter]);

  // Auto-generate slug from title
  useEffect(() => {
    if (frontmatter.title && !frontmatter.slug) {
      setFrontmatter((prev) => ({
        ...prev,
        slug: generateSlug(frontmatter.title),
      }));
    }
  }, [frontmatter.title]);

  // Validate on change
  useEffect(() => {
    const validation = validateFrontmatter(frontmatter);
    setErrors(validation.errors);
  }, [frontmatter]);

  const handleFieldChange = (key: string, value: any): void => {
    setFrontmatter((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleArrayItemAdd = (key: string, value: string): void => {
    if (!value.trim()) return;
    setFrontmatter((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), value.trim()],
    }));
  };

  const handleArrayItemRemove = (key: string, index: number): void => {
    setFrontmatter((prev) => {
      const array = [...(prev[key] || [])];
      array.splice(index, 1);
      return {
        ...prev,
        [key]: array,
      };
    });
  };

  const handleYamlChange = (yamlString: string): void => {
    try {
      const parsed = yamlToFrontmatter(yamlString);
      setFrontmatter(parsed);
    } catch (error) {
      // Don't update frontmatter if YAML is invalid
      console.error('Invalid YAML:', error);
    }
  };

  const handleSave = async (e: FormEvent): Promise<void> => {
    e.preventDefault();

    const validation = validateFrontmatter(frontmatter);
    if (!validation.valid) {
      setErrors(validation.errors);
      setActiveTab('form'); // Switch to form to show errors
      return;
    }

    setIsSaving(true);
    try {
      await onSave(frontmatter);
      onClose();
    } catch (error) {
      console.error('Failed to save frontmatter:', error);
      alert(error instanceof Error ? error.message : 'Failed to save frontmatter');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyYaml = (): void => {
    try {
      const yaml = frontmatterToYaml(frontmatter);
      navigator.clipboard.writeText(`---\n${yaml}---\n`);
      alert('YAML copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy YAML:', error);
      alert('Failed to copy YAML');
    }
  };

  const renderField = (field: FrontmatterField): JSX.Element => {
    const value = frontmatter[field.key];
    const error = errors[field.key];
    const fieldId = `field-${field.key}`;

    switch (field.type) {
      case 'string':
        return (
          <div key={field.key} className="space-y-2">
            <label htmlFor={fieldId} className="flex items-center gap-2 text-sm font-medium text-[var(--text)]">
              <span>
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
              </span>
              {field.description && (
                <span
                  className="text-[var(--text-muted)] cursor-help"
                  title={field.description}
                  aria-label={`Help for ${field.label}: ${field.description}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              )}
            </label>
            <input
              id={fieldId}
              type="text"
              value={value || ''}
              onChange={(e) => handleFieldChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className={`w-full px-3 py-2 bg-[var(--surface)] border rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                error ? 'border-red-500' : 'border-[var(--border)]'
              }`}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!error && field.description && (
              <p className="text-sm text-[var(--text-muted)]">{field.description}</p>
            )}
          </div>
        );

      case 'number':
        return (
          <div key={field.key} className="space-y-2">
            <label htmlFor={fieldId} className="flex items-center gap-2 text-sm font-medium text-[var(--text)]">
              <span>
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
              </span>
              {field.description && (
                <span
                  className="text-[var(--text-muted)] cursor-help"
                  title={field.description}
                  aria-label={`Help for ${field.label}: ${field.description}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              )}
            </label>
            <input
              id={fieldId}
              type="number"
              value={value ?? ''}
              onChange={(e) => handleFieldChange(field.key, e.target.value ? Number(e.target.value) : undefined)}
              placeholder={field.placeholder}
              className={`w-full px-3 py-2 bg-[var(--surface)] border rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                error ? 'border-red-500' : 'border-[var(--border)]'
              }`}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!error && field.description && (
              <p className="text-sm text-[var(--text-muted)]">{field.description}</p>
            )}
          </div>
        );

      case 'boolean':
        return (
          <div key={field.key} className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-[var(--text)]">
              <span>
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
              </span>
              {field.description && (
                <span
                  className="text-[var(--text-muted)] cursor-help"
                  title={field.description}
                  aria-label={`Help for ${field.label}: ${field.description}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              )}
            </div>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={value ?? field.defaultValue ?? false}
                onChange={(e) => handleFieldChange(field.key, e.target.checked)}
                className="w-4 h-4 text-[var(--accent)] bg-[var(--surface)] border-[var(--border)] rounded focus:ring-[var(--accent)]"
              />
              <span className="text-sm text-[var(--text)]">Enable</span>
            </label>
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!error && field.description && (
              <p className="text-sm text-[var(--text-muted)] ml-7">{field.description}</p>
            )}
          </div>
        );

      case 'date':
        return (
          <div key={field.key} className="space-y-2">
            <label htmlFor={fieldId} className="block text-sm font-medium text-[var(--text)]">
              {field.label}
              {field.required && <span className="text-red-400 ml-1">*</span>}
            </label>
            <input
              id={fieldId}
              type="date"
              value={value || ''}
              onChange={(e) => handleFieldChange(field.key, e.target.value)}
              className={`w-full px-3 py-2 bg-[var(--surface)] border rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                error ? 'border-red-500' : 'border-[var(--border)]'
              }`}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!error && field.description && (
              <p className="text-sm text-[var(--text-muted)]">{field.description}</p>
            )}
          </div>
        );

      case 'array': {
        const arrayValue = Array.isArray(value) ? value : [];
        return (
          <div key={field.key} className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-[var(--text)]">
              <span>
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
              </span>
              {field.description && (
                <span
                  className="text-[var(--text-muted)] cursor-help"
                  title={field.description}
                  aria-label={`Help for ${field.label}: ${field.description}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              )}
            </label>
            <div className="space-y-2">
              {arrayValue.map((item: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const newArray = [...arrayValue];
                      newArray[index] = e.target.value;
                      handleFieldChange(field.key, newArray);
                    }}
                    className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayItemRemove(field.key, index)}
                    className="px-3 py-2 text-red-400 hover:text-red-300 transition-colors"
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </div>
              ))}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add new item..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleArrayItemAdd(field.key, e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                  className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-md text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    if (input.value) {
                      handleArrayItemAdd(field.key, input.value);
                      input.value = '';
                    }
                  }}
                  className="px-4 py-2 bg-[var(--accent)] text-white rounded-md hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!error && field.description && (
              <p className="text-sm text-[var(--text-muted)]">{field.description}</p>
            )}
          </div>
        );
      }

      default:
        return <div key={field.key} />;
    }
  };

  if (!isOpen) {
    return null;
  }

  const yamlPreview = frontmatterToYaml(frontmatter);
  const validation = validateFrontmatter(frontmatter);
  const hasErrors = !validation.valid;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="bg-[var(--surface)] border border-[var(--border)] rounded-lg shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-[var(--text)]">Edit Metadata</h2>
            <button
              onClick={() => setShowFieldDiscovery(!showFieldDiscovery)}
              className="px-3 py-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)] rounded-md hover:bg-[var(--surface-hover)] transition-colors"
              title="Show available fields"
            >
              {showFieldDiscovery ? 'Hide' : 'Show'} Fields
            </button>
          </div>
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Field Discovery Panel */}
        {showFieldDiscovery && (
          <div className="px-6 py-4 bg-[var(--surface-hover)] border-b border-[var(--border)]">
            <h3 className="text-sm font-semibold text-[var(--text)] mb-3">Available Fields</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FRONTMATTER_FIELDS.map((field) => (
                <div key={field.key} className="text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--text)]">{field.label}</span>
                    {field.required && <span className="text-red-400 text-xs">*</span>}
                    <span className="text-xs text-[var(--text-muted)]">({field.type})</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{field.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab selector */}
        <div className="flex gap-2 px-6 pt-4 border-b border-[var(--border)]">
          <button
            onClick={() => setActiveTab('form')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'form'
                ? 'text-[var(--text)] border-b-2 border-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Form
          </button>
          <button
            onClick={() => setActiveTab('yaml')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'yaml'
                ? 'text-[var(--text)] border-b-2 border-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            YAML Preview
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {activeTab === 'form' && (
              <div className="space-y-6">
                {FRONTMATTER_FIELDS.map((field) => renderField(field))}
              </div>
            )}

            {activeTab === 'yaml' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text)] mb-2">
                    YAML Preview
                  </label>
                  <textarea
                    value={yamlPreview}
                    onChange={(e) => handleYamlChange(e.target.value)}
                    className="w-full h-64 px-3 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-md text-[var(--text)] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    placeholder="---&#10;title: ...&#10;---"
                  />
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Edit YAML directly. Changes will be reflected in the form view.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyYaml}
                  className="px-4 py-2 bg-[var(--surface-hover)] border border-[var(--border)] rounded-md text-[var(--text)] hover:bg-[var(--surface)] transition-colors"
                >
                  Copy YAML
                </button>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-[var(--border)] flex items-center justify-between gap-4">
            <div className="flex-1">
              {hasErrors && (
                <p className="text-sm text-red-400">
                  Please fix errors before saving ({Object.keys(errors).length} error{Object.keys(errors).length !== 1 ? 's' : ''})
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-[var(--border)] rounded-md text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving || hasErrors}
                className="px-4 py-2 bg-[var(--accent)] text-white rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

