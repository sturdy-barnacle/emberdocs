/**
 * Frontmatter schema definitions
 * Defines field types, validation rules, and descriptions
 */

export type FieldType = 'string' | 'number' | 'boolean' | 'array' | 'date';

export interface FrontmatterField {
  key: string;
  label: string;
  type: FieldType;
  required: boolean;
  description: string;
  defaultValue?: any;
  validation?: (value: any) => string | null; // null = valid, string = error message
  placeholder?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>; // field key -> error message
}

/**
 * Default frontmatter fields schema
 */
export const FRONTMATTER_FIELDS: FrontmatterField[] = [
  {
    key: 'title',
    label: 'Title',
    type: 'string',
    required: true,
    description: 'The title of the document. Used in navigation and page headers.',
    placeholder: 'My Document Title',
    validation: (value) => {
      if (!value || typeof value !== 'string' || value.trim().length === 0) {
        return 'Title is required';
      }
      if (value.length > 200) {
        return 'Title must be less than 200 characters';
      }
      return null;
    },
  },
  {
    key: 'slug',
    label: 'Slug',
    type: 'string',
    required: false,
    description: 'URL-friendly identifier. Auto-generated from title if not provided.',
    placeholder: 'my-document-title',
    validation: (value) => {
      if (value && typeof value === 'string') {
        // Check for valid slug format (lowercase, alphanumeric, hyphens, underscores)
        if (!/^[a-z0-9_-]+$/.test(value)) {
          return 'Slug must contain only lowercase letters, numbers, hyphens, and underscores';
        }
      }
      return null;
    },
  },
  {
    key: 'author',
    label: 'Author',
    type: 'string',
    required: false,
    description: 'The author of the document.',
    placeholder: 'John Doe',
    validation: (value) => {
      if (value && typeof value !== 'string') {
        return 'Author must be a string';
      }
      return null;
    },
  },
  {
    key: 'date',
    label: 'Date',
    type: 'date',
    required: false,
    description: 'Publication or last modified date. Format: YYYY-MM-DD',
    placeholder: '2025-01-15',
    validation: (value) => {
      if (value && typeof value === 'string') {
        // Validate date format (YYYY-MM-DD)
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(value)) {
          return 'Date must be in YYYY-MM-DD format';
        }
        // Check if date is valid
        const date = new Date(value);
        if (isNaN(date.getTime())) {
          return 'Invalid date';
        }
      }
      return null;
    },
  },
  {
    key: 'tags',
    label: 'Tags',
    type: 'array',
    required: false,
    description: 'Tags for categorizing the document. Used for search and filtering.',
    defaultValue: [],
    validation: (value) => {
      if (value !== undefined && !Array.isArray(value)) {
        return 'Tags must be an array';
      }
      if (Array.isArray(value)) {
        const invalidTags = value.filter((tag) => typeof tag !== 'string' || tag.trim().length === 0);
        if (invalidTags.length > 0) {
          return 'All tags must be non-empty strings';
        }
      }
      return null;
    },
  },
  {
    key: 'published',
    label: 'Published',
    type: 'boolean',
    required: false,
    description: 'Whether the document is published and visible to users.',
    defaultValue: true,
    validation: (value) => {
      if (value !== undefined && typeof value !== 'boolean') {
        return 'Published must be a boolean';
      }
      return null;
    },
  },
  {
    key: 'order',
    label: 'Order',
    type: 'number',
    required: false,
    description: 'Numeric order for sorting in navigation. Lower numbers appear first.',
    placeholder: '1',
    validation: (value) => {
      if (value !== undefined) {
        if (typeof value !== 'number' || isNaN(value)) {
          return 'Order must be a number';
        }
        if (!Number.isInteger(value)) {
          return 'Order must be an integer';
        }
      }
      return null;
    },
  },
];

/**
 * Get field definition by key
 */
export function getField(key: string): FrontmatterField | undefined {
  return FRONTMATTER_FIELDS.find((field) => field.key === key);
}

/**
 * Get all field keys
 */
export function getFieldKeys(): string[] {
  return FRONTMATTER_FIELDS.map((field) => field.key);
}

/**
 * Validate frontmatter against schema
 */
export function validateFrontmatter(metadata: Record<string, any>): ValidationResult {
  const errors: Record<string, string> = {};

  for (const field of FRONTMATTER_FIELDS) {
    const value = metadata[field.key];

    // Check required fields
    if (field.required && (value === undefined || value === null || value === '')) {
      errors[field.key] = `${field.label} is required`;
      continue;
    }

    // Skip validation if value is undefined and field is not required
    if (value === undefined || value === null) {
      continue;
    }

    // Type checking
    switch (field.type) {
      case 'string':
        if (typeof value !== 'string') {
          errors[field.key] = `${field.label} must be a string`;
        }
        break;
      case 'number':
        if (typeof value !== 'number' || isNaN(value)) {
          errors[field.key] = `${field.label} must be a number`;
        }
        break;
      case 'boolean':
        if (typeof value !== 'boolean') {
          errors[field.key] = `${field.label} must be a boolean`;
        }
        break;
      case 'array':
        if (!Array.isArray(value)) {
          errors[field.key] = `${field.label} must be an array`;
        }
        break;
      case 'date':
        if (typeof value !== 'string') {
          errors[field.key] = `${field.label} must be a string`;
        }
        break;
    }

    // Custom validation
    if (!errors[field.key] && field.validation) {
      const validationError = field.validation(value);
      if (validationError) {
        errors[field.key] = validationError;
      }
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

