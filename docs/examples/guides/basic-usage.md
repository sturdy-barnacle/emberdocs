---
title: "Basic Usage"
slug: "guides/basic-usage"
author: "EmberDocs Team"
date: "2025-01-15"
tags: ["guides", "usage"]
published: true
order: 4
---

# Basic Usage

Learn the fundamental concepts and workflows for using EmberDocs.

## Creating Documents

Every document is a Markdown file with a YAML frontmatter block at the top:

```markdown
---
title: "My Document"
slug: "my-document"
published: true
date: "2025-01-15"
tags: ["example", "documentation"]
---

# Document content goes here
```

### Frontmatter Fields

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Display title for the document |
| `slug` | string | URL-safe identifier |
| `published` | boolean | Whether to include in navigation |
| `date` | string | Publication date (ISO format) |
| `tags` | array | Document tags for categorization |
| `order` | number | Sort order in navigation |
| `author` | string | Document author |

## Writing Markdown

EmberDocs supports standard Markdown with GitHub-flavored extensions:

### Headings

```markdown
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
```

### Lists

**Unordered List:**
```markdown
- Item 1
- Item 2
  - Nested item
  - Another nested item
```

**Ordered List:**
```markdown
1. First step
2. Second step
3. Third step
```

### Code Blocks

Inline code: `` `const x = 5;` ``

Code block with syntax highlighting:

````markdown
```typescript
const greet = (name: string): string => {
  return `Hello, ${name}!`;
};
```
````

### Links

```markdown
[Internal link](/docs/guides/basic-usage)
[External link](https://example.com)
```

## Organization

Organize your documents in directories:

```
docs/
├── index.md
├── getting-started/
│   ├── introduction.md
│   └── installation.md
└── guides/
    ├── basic-usage.md
    └── advanced-features.md
```

EmberDocs automatically generates navigation based on this structure.

## Metadata

Access document metadata in your components:

```typescript
const parsed = parseMarkdown(content);
console.log(parsed.frontmatter.title); // "My Document"
console.log(parsed.toc); // Table of contents
console.log(parsed.body); // Markdown body
```

## Table of Contents

EmberDocs automatically generates a table of contents from headings. Just write natural headings in your content.

## Next Steps

- Learn about [Advanced Features](/docs/guides/advanced-features)
- Explore the [API Reference](/docs/api-reference/configuration)
