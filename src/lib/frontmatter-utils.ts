/**
 * Frontmatter YAML serialization utilities
 * Converts between frontmatter objects and YAML strings
 */

import yaml from 'js-yaml';
import { DocumentMetadata } from './types';
import { validateFrontmatter, getField, FRONTMATTER_FIELDS } from './frontmatter-schema';
import { generateSlug } from './content';

/**
 * Convert frontmatter object to YAML string
 * Includes proper formatting and ordering
 */
export function frontmatterToYaml(metadata: Record<string, any>): string {
  // Filter out undefined values and apply defaults
  const cleaned: Record<string, any> = {};

  for (const field of FRONTMATTER_FIELDS) {
    const value = metadata[field.key];
    if (value !== undefined && value !== null) {
      // Apply default if value is empty and default exists
      if (value === '' && field.defaultValue !== undefined) {
        cleaned[field.key] = field.defaultValue;
      } else {
        cleaned[field.key] = value;
      }
    } else if (field.defaultValue !== undefined && field.required) {
      cleaned[field.key] = field.defaultValue;
    }
  }

  // Add any additional custom fields that aren't in the schema
  for (const [key, value] of Object.entries(metadata)) {
    if (!FRONTMATTER_FIELDS.find((f) => f.key === key) && value !== undefined && value !== null) {
      cleaned[key] = value;
    }
  }

  // Generate slug from title if not provided
  if (cleaned.title && !cleaned.slug) {
    cleaned.slug = generateSlug(cleaned.title);
  }

  try {
    return yaml.dump(cleaned, {
      lineWidth: -1, // No line wrapping
      noRefs: true, // Don't use YAML references
      sortKeys: false, // Preserve order
      quotingType: '"', // Use double quotes for strings
    });
  } catch (error) {
    throw new Error(`Failed to serialize frontmatter to YAML: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Parse YAML string to frontmatter object
 */
export function yamlToFrontmatter(yamlString: string): Record<string, any> {
  try {
    const parsed = yaml.load(yamlString) as Record<string, any>;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      throw new Error('Frontmatter must be an object');
    }
    return parsed;
  } catch (error) {
    throw new Error(`Failed to parse YAML: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Validate frontmatter and return validation result
 */
export function validateFrontmatterData(metadata: Record<string, any>): ReturnType<typeof validateFrontmatter> {
  return validateFrontmatter(metadata);
}

/**
 * Merge frontmatter updates with existing frontmatter
 * Preserves existing fields that aren't being updated
 */
export function mergeFrontmatter(existing: Record<string, any>, updates: Record<string, any>): Record<string, any> {
  const merged = { ...existing };

  for (const [key, value] of Object.entries(updates)) {
    // If value is explicitly set to null or empty string, remove it (unless it's required)
    const field = getField(key);
    if (value === null || value === '') {
      if (!field?.required) {
        delete merged[key];
      } else {
        merged[key] = field.defaultValue;
      }
    } else {
      merged[key] = value;
    }
  }

  return merged;
}

/**
 * Format complete markdown file with frontmatter and body
 */
export function formatMarkdownFile(frontmatter: Record<string, any>, body: string): string {
  const yamlContent = frontmatterToYaml(frontmatter);
  return `---\n${yamlContent}---\n${body}`;
}

/**
 * Extract frontmatter and body from markdown file content
 * Similar to parseMarkdown but returns raw strings
 */
export function splitMarkdownFile(content: string): { frontmatter: string; body: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (match) {
    return {
      frontmatter: match[1],
      body: match[2],
    };
  }

  // No frontmatter found
  return {
    frontmatter: '',
    body: content,
  };
}

