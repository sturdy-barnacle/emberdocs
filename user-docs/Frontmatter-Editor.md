# Frontmatter Editor Guide

The Frontmatter Editor is an optional UI tool that allows non-technical users to edit document metadata without YAML knowledge.

## Enabling the Editor

To use the frontmatter editor, you must:

1. **Enable the feature** in your `.env.local`:
   ```bash
   NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true
   ```

2. **Configure authentication** (see [Authentication Setup](#authentication-setup) below)

3. **Restart your development server** after adding environment variables

## Using the Editor

### Accessing the Editor

1. Navigate to any documentation page
2. Click the **"Edit Metadata"** or **"Login to Edit"** button (appears when editing is enabled)
3. If not authenticated, you'll be prompted to log in first

### Editing Fields

The editor provides a form-based interface for editing frontmatter:

- **Title** (required): The document title
- **Slug** (optional): URL-friendly identifier (auto-generated from title)
- **Author** (optional): Document author name
- **Date** (optional): Publication date (YYYY-MM-DD format)
- **Tags** (optional): Array of tags for categorization
- **Published** (optional): Boolean to show/hide document
- **Order** (optional): Numeric value for sidebar sorting

### Field Discovery

Click the **"Show Fields"** button in the editor header to see all available fields with descriptions.

### Tooltips

Each field has a help icon (ℹ️) that shows a tooltip with field description when hovered.

### Validation

- Required fields are marked with a red asterisk (*)
- Invalid values are highlighted in red with error messages
- You cannot save until all errors are fixed

### YAML Preview

Switch to the **"YAML Preview"** tab to:
- See the generated YAML
- Edit YAML directly (changes sync back to the form)
- Copy YAML to clipboard for manual editing

## Authentication Setup

### Option 1: Development Token (Local Development)

For local development, use a simple token:

```bash
# Generate a secure token
openssl rand -hex 32

# Add to .env.local
EMBERDOCS_DEV_EDIT_TOKEN=your-generated-token-here
```

When logging in, enter this token in the "Dev Token" tab.

### Option 2: Magic SDK (Production)

For production deployments, use Magic SDK for passwordless authentication:

1. **Set up Magic SDK** (see [Magic SDK Setup Guide](../docs/MAGIC-SDK-SETUP.md))
2. **Add to .env.local**:
   ```bash
   NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY=pk_live_...
   MAGIC_SECRET_KEY=sk_live_...
   EMBERDOCS_ALLOWED_EDITORS=editor1@example.com,editor2@example.com
   ```

3. **Log in**: Enter your email (must be in the allowlist) and check your email for the magic link

## Best Practices

1. **Always validate**: Check the YAML preview before saving
2. **Use meaningful titles**: Titles appear in navigation and search results
3. **Set order values**: Use the `order` field to control sidebar sorting
4. **Tag consistently**: Use consistent tag names across related documents
5. **Keep slugs simple**: Let the editor auto-generate slugs from titles

## Troubleshooting

### Editor Not Showing

- Verify `NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true` is set
- Check that at least one authentication method is configured
- Restart your development server after changing environment variables

### Can't Save Changes

- Check that you're authenticated (see login status in button area)
- Verify all required fields are filled
- Check for validation errors (red text under fields)
- Ensure your email is in `EMBERDOCS_ALLOWED_EDITORS` (for Magic SDK)

### Date Format Issues

- Dates must be in `YYYY-MM-DD` format
- Use the date picker (click the date field) for easier selection
- Invalid dates will show an error message

### Tags Not Saving

- Ensure tags are non-empty strings
- Remove any empty tags before saving
- Tags are stored as an array in YAML

## Manual Editing Still Works

The editor is optional - you can still edit frontmatter manually:

1. Edit the markdown file directly
2. Modify the YAML frontmatter section
3. Commit changes via Git

Both workflows can coexist.

