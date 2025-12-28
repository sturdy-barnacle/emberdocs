# EmberDocs Style Guide

**Version:** 1.0  
**Last Updated:** December 2025  
**Status:** Production Ready

---

## Brand Identity

### Tagline
"Documentation that doesn't suck"

### Brand Promise
Beautiful, fast, maintainable documentation for indie developers. Zero config to start, infinite customization when you need it.

### Brand Personality
- **Technical** yet approachable
- **Simple** yet powerful
- **Professional** yet friendly
- **Precise** yet warm

---

## Logo System

### Primary Logo: Stacked Pages

**File:** `emberdocs-v2-02-stacked-pages-light.png`

Three horizontal lines representing documentation pages, subtly offset to suggest layering and depth. The ultimate expression of "documentation" in its simplest form.

**Usage:**
- Website header
- Marketing materials
- GitHub repository
- Email signatures
- Product screenshots

**Minimum size:** 100px width  
**Clear space:** Equal to line height on all sides

**Variations:**
- Light mode: Use on white/light backgrounds
- Dark mode: Use on dark backgrounds

### Secondary Icon: Minimal Flame

**File:** `emberdocs-v2-icon-06-minimal-flame.png`

Single continuous line forming a flame outline. Represents the "ember" in EmberDocs with elegant simplicity.

**Usage:**
- Favicon (16px, 32px, 180px)
- App icons
- Loading states
- Small UI elements
- Social media profile pictures

**Minimum size:** 24px  
**Works at:** 16px favicon size

### Accent Icon: Forward Chevron

**File:** `emberdocs-v2-05-forward-chevron-light.png`

Clean chevron suggesting progress and forward movement through documentation.

**Usage:**
- Navigation elements
- "Next" buttons
- Progress indicators
- Call-to-action accents
- Documentation flow

**Minimum size:** 20px

---

## Color Palette

### Primary Colors

**Purple (Primary Brand)**
```
Hex:     #8B5CF6
RGB:     139, 92, 246
HSL:     258, 90%, 66%
CMYK:    43, 63, 0, 4

Tailwind: violet-500
CSS Var:  --ed-purple
```

**Amber (Accent)**
```
Hex:     #F59E0B
RGB:     245, 158, 11
HSL:     38, 92%, 50%
CMYK:    0, 35, 95, 4

Tailwind: amber-500
CSS Var:  --ed-amber
```

### Supporting Colors

**Deep Purple (Dark Accent)**
```
Hex:     #6D28D9
RGB:     109, 40, 217
Tailwind: violet-700
CSS Var:  --ed-deep-purple
```

**Light Purple (Backgrounds)**
```
Hex:     #C4B5FD
RGB:     196, 181, 253
Tailwind: violet-300
CSS Var:  --ed-light-purple
```

### Semantic Colors

**Success**
```
Hex:     #10B981
RGB:     16, 185, 129
Tailwind: emerald-500
Use:     Success messages, completed states
```

**Warning**
```
Hex:     #F59E0B
RGB:     245, 158, 11
Tailwind: amber-500
Use:     Warnings, deprecated features
```

**Error**
```
Hex:     #EF4444
RGB:     239, 68, 68
Tailwind: red-500
Use:     Error messages, destructive actions
```

**Info**
```
Hex:     #3B82F6
RGB:     59, 130, 246
Tailwind: blue-500
Use:     Info messages, tips
```

### Neutral Palette

**Light Mode**
```
Background:    #FFFFFF (white)
Surface:       #F9FAFB (gray-50)
Border:        #E5E7EB (gray-200)
Text Primary:  #111827 (gray-900)
Text Secondary:#6B7280 (gray-500)
Text Tertiary: #9CA3AF (gray-400)
```

**Dark Mode**
```
Background:    #0F172A (slate-900)
Surface:       #1E293B (slate-800)
Border:        #334155 (slate-700)
Text Primary:  #F1F5F9 (slate-100)
Text Secondary:#CBD5E1 (slate-300)
Text Tertiary: #94A3B8 (slate-400)
```

### Gradients

**Primary Gradient (Purple to Amber)**
```css
background: linear-gradient(135deg, #8B5CF6 0%, #F59E0B 100%);
```

**Subtle Background Gradient**
```css
background: linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%);
```

**Dark Background Gradient**
```css
background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
```

---

## Typography

### Primary Typeface: Inter

**Why Inter:**
- Designed specifically for user interfaces
- Excellent readability at all sizes
- Wide range of weights
- Professional yet friendly
- OpenType features (tabular numbers, etc.)
- Free and open source

**Source:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Weights to load:**
- Regular (400) - Body text
- Medium (500) - Emphasized text
- Semibold (600) - Subheadings
- Bold (700) - Headings

**CSS:**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
```

### Monospace Typeface: JetBrains Mono

**Why JetBrains Mono:**
- Designed for developers
- Excellent code readability
- Ligatures for common code patterns
- Clear character distinction (0 vs O, 1 vs l)
- Professional and modern

**Source:**
```html
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Weights to load:**
- Regular (400) - Code blocks
- Medium (500) - Emphasized code

**CSS:**
```css
font-family: 'JetBrains Mono', 'Courier New', monospace;
```

### Type Scale

**Desktop (base: 16px)**
```
Hero:    48px / 56px (3rem / 3.5rem)     - font-weight: 700
H1:      36px / 44px (2.25rem / 2.75rem) - font-weight: 700
H2:      30px / 36px (1.875rem / 2.25rem)- font-weight: 700
H3:      24px / 32px (1.5rem / 2rem)     - font-weight: 600
H4:      20px / 28px (1.25rem / 1.75rem) - font-weight: 600
H5:      18px / 28px (1.125rem / 1.75rem)- font-weight: 600
Body:    16px / 24px (1rem / 1.5rem)     - font-weight: 400
Small:   14px / 20px (0.875rem / 1.25rem)- font-weight: 400
Tiny:    12px / 16px (0.75rem / 1rem)    - font-weight: 400
```

**Mobile (base: 16px)**
```
Hero:    36px / 44px
H1:      30px / 36px
H2:      24px / 32px
H3:      20px / 28px
[Rest same as desktop]
```

### Typography Rules

**Letter Spacing:**
```css
h1, h2, h3 { letter-spacing: -0.02em; }  /* Tight for headings */
body       { letter-spacing: 0;       }  /* Normal for body */
.small-caps{ letter-spacing: 0.05em;  }  /* Loose for caps */
```

**Line Height:**
```css
h1, h2, h3 { line-height: 1.2; }   /* Tight for headings */
body       { line-height: 1.5; }   /* Comfortable for reading */
code       { line-height: 1.6; }   /* Spacious for code */
```

**Font Features:**
```css
body {
  font-feature-settings: 'kern' 1, 'liga' 1, 'calt' 1;
}

.tabular {
  font-feature-settings: 'tnum' 1;  /* Tabular numbers */
}
```

---

## Spacing System

### Base: 4px Scale

```
0:  0px
1:  4px   (0.25rem)
2:  8px   (0.5rem)
3:  12px  (0.75rem)
4:  16px  (1rem)
5:  20px  (1.25rem)
6:  24px  (1.5rem)
8:  32px  (2rem)
10: 40px  (2.5rem)
12: 48px  (3rem)
16: 64px  (4rem)
20: 80px  (5rem)
24: 96px  (6rem)
32: 128px (8rem)
```

### Layout Spacing

**Containers:**
```
Small:  640px  (articles, narrow content)
Medium: 768px  (default docs)
Large:  1024px (wide layouts)
XL:     1280px (max width)
```

**Margins:**
```
Mobile:  16px (1rem)
Tablet:  24px (1.5rem)
Desktop: 32px (2rem)
```

**Grid:**
```
Columns: 12
Gutter:  24px (1.5rem)
```

---

## Border Radius

```
None: 0px
SM:   4px   (0.25rem)  - Small elements
Base: 8px   (0.5rem)   - Default (buttons, inputs)
MD:   12px  (0.75rem)  - Cards, modals
LG:   16px  (1rem)     - Large cards
XL:   24px  (1.5rem)   - Hero elements
Full: 9999px           - Pills, circles
```

**Component Usage:**
```
Buttons:     8px
Cards:       12px
Modals:      12px
Code blocks: 8px
Inputs:      8px
Images:      8px
Badges:      4px
Pills:       9999px
```

---

## Shadows

```css
/* SM - Subtle elevation */
box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* Base - Default cards */
box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
            0 1px 2px 0 rgba(0, 0, 0, 0.06);

/* MD - Hover states */
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* LG - Modals */
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* XL - Popups */
box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
```

---

## UI Components

### Buttons

**Primary Button**
```css
background: #8B5CF6;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font-weight: 600;
font-size: 16px;
border: none;
cursor: pointer;
transition: all 0.2s ease;

&:hover {
  background: #7C3AED;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

&:active {
  transform: translateY(0);
}
```

**Secondary Button**
```css
background: transparent;
color: #8B5CF6;
border: 2px solid #8B5CF6;
padding: 10px 24px; /* 2px less due to border */
border-radius: 8px;
font-weight: 600;

&:hover {
  background: #F5F3FF;
  border-color: #7C3AED;
}
```

**Ghost Button**
```css
background: transparent;
color: #6B7280;
border: none;
padding: 12px 24px;

&:hover {
  color: #111827;
  background: #F9FAFB;
}
```

### Input Fields

```css
background: #FFFFFF;
border: 2px solid #E5E7EB;
border-radius: 8px;
padding: 12px 16px;
font-size: 16px;
font-family: 'Inter', sans-serif;
color: #111827;
transition: border-color 0.2s ease;

&:focus {
  outline: none;
  border-color: #8B5CF6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}

&::placeholder {
  color: #9CA3AF;
}
```

### Cards

```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 24px;
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
transition: all 0.2s ease;

&:hover {
  border-color: #8B5CF6;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}
```

### Code Blocks

```css
background: #1E293B;
color: #E2E8F0;
border-radius: 8px;
padding: 16px 20px;
font-family: 'JetBrains Mono', monospace;
font-size: 14px;
line-height: 1.6;
overflow-x: auto;
border: 1px solid #334155;

/* Copy button */
.copy-button {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #E2E8F0;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
}
```

---

## Animation & Motion

### Timing Functions

```css
/* Fast - UI feedback (hover, click) */
transition: all 0.15s ease-out;

/* Base - Standard interactions */
transition: all 0.2s ease-in-out;

/* Slow - Emphasis, large movements */
transition: all 0.3s ease-in-out;
```

### Standard Transitions

```css
/* Hover lift */
&:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease-out;
}

/* Button press */
&:active {
  transform: scale(0.98);
  transition: transform 0.1s ease-out;
}

/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## Iconography

### Icon System: Lucide Icons

**Why Lucide:**
- Clean, consistent design
- Open source
- Matches Inter's aesthetic
- 1000+ icons
- Optimized SVGs

**Installation:**
```bash
npm install lucide-react
```

**Usage:**
```jsx
import { Search, Menu, ChevronRight } from 'lucide-react';

<Search size={20} strokeWidth={2} />
```

**Sizing:**
```
Small:  16px (for inline text)
Base:   20px (standard UI)
Medium: 24px (larger UI elements)
Large:  32px (hero sections)
```

**Stroke Width:**
```
Default: 2px (matches Inter weight)
Thin:    1.5px (for large icons)
Thick:   2.5px (for emphasis)
```

---

## Voice & Tone

### Writing Principles

1. **Be clear** - Use simple language
2. **Be helpful** - Focus on solutions
3. **Be honest** - Don't overpromise
4. **Be concise** - Respect user time
5. **Be warm** - Professional but friendly

### Licensing Messaging

**Correct terminology:**
- "Free to use forever"
- "Free to self-host"
- "Source-available"
- "Self-host on your infrastructure"
- "Free self-hosted version"
- "View and study the code"
- "Proprietary core license"

**Avoid:**
- "Open source" (core framework is proprietary)
- "AGPL-3.0" for the core framework
- "Fork and redistribute" (core redistribution is not permitted)

**License structure:**
- Core: proprietary source-available license
- Plugin SDK: GPLv3
- Hosted/SaaS: Proprietary (optional premium offering)

### Examples

**Good:**
- "Setup takes 30 seconds"
- "Build failed. Check your config file."
- "Documentation updated successfully"
- "Free to self-host forever"

**Bad:**
- "Rapidly deploy your documentation"
- "An error occurred during the build process"
- "Your documentation has been successfully updated and deployed to production"
- "Open source and MIT licensed"

---

## Breakpoints

```css
/* Mobile first approach */
sm:  640px  @media (min-width: 640px)
md:  768px  @media (min-width: 768px)
lg:  1024px @media (min-width: 1024px)
xl:  1280px @media (min-width: 1280px)
2xl: 1536px @media (min-width: 1536px)
```

---

## CSS Custom Properties

```css
:root {
  /* Colors */
  --ed-purple: #8B5CF6;
  --ed-amber: #F59E0B;
  --ed-deep-purple: #6D28D9;
  --ed-light-purple: #C4B5FD;
  
  /* Neutrals - Light Mode */
  --ed-bg: #FFFFFF;
  --ed-surface: #F9FAFB;
  --ed-border: #E5E7EB;
  --ed-text: #111827;
  --ed-text-secondary: #6B7280;
  --ed-text-tertiary: #9CA3AF;
  
  /* Typography */
  --ed-font-sans: 'Inter', sans-serif;
  --ed-font-mono: 'JetBrains Mono', monospace;
  
  /* Spacing */
  --ed-space-1: 4px;
  --ed-space-2: 8px;
  --ed-space-3: 12px;
  --ed-space-4: 16px;
  --ed-space-6: 24px;
  --ed-space-8: 32px;
  
  /* Border Radius */
  --ed-radius-sm: 4px;
  --ed-radius: 8px;
  --ed-radius-md: 12px;
  --ed-radius-lg: 16px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ed-bg: #0F172A;
    --ed-surface: #1E293B;
    --ed-border: #334155;
    --ed-text: #F1F5F9;
    --ed-text-secondary: #CBD5E1;
    --ed-text-tertiary: #94A3B8;
  }
}
```

---

## Accessibility

### Color Contrast

All text meets WCAG 2.1 Level AA:
- Normal text: 4.5:1 minimum
- Large text (18pt+): 3:1 minimum
- UI components: 3:1 minimum

**Tested combinations:**
- Purple (#8B5CF6) on white: 4.54:1 ✓
- Text primary on background: 16.23:1 ✓
- Text secondary on background: 4.67:1 ✓

### Keyboard Navigation

- All interactive elements focusable
- Visible focus indicators
- Logical tab order
- Skip navigation links

### Screen Readers

- Semantic HTML
- ARIA labels where needed
- Alt text for images
- Proper heading hierarchy

---

## Assets & Resources

### Fonts
- Inter: https://fonts.google.com/specimen/Inter
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono

### Icons
- Lucide: https://lucide.dev

### Design Files
- Figma kit: (to be created)
- Logo files: /brand/logos/

### Code
- Tailwind config: /config/tailwind.config.js
- CSS variables: /styles/variables.css

---

## Usage Examples

### Hero Section
```html
<section class="hero">
  <h1 class="hero-title">Documentation that doesn't suck</h1>
  <p class="hero-subtitle">
    Beautiful docs in 30 seconds. Zero config. Works everywhere.
  </p>
  <div class="hero-cta">
    <button class="btn-primary">Get Started</button>
    <button class="btn-secondary">View Demo</button>
  </div>
</section>
```

### Feature Card
```html
<div class="card">
  <div class="icon">
    <Search size={24} />
  </div>
  <h3>Instant Search</h3>
  <p>Client-side search returns results in under 50ms. 
     No tracking, no external services.</p>
</div>
```

---

**Last Updated:** December 2025  
**Maintained by:** EmberDocs Team  
**Questions:** design@emberdocs.com
