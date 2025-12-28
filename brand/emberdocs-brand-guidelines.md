# EmberDocs Brand Guidelines

**Version:** 1.0  
**Last Updated:** December 2025

---

## Brand Overview

EmberDocs is a documentation framework that makes creating beautiful, fast, and maintainable docs simple for indie developers. The brand embodies technical excellence without pretension, warmth without frivolity, and simplicity without limitation.

**Brand Personality:**
- Professional yet approachable
- Technical yet accessible
- Simple yet powerful
- Warm yet focused

**Brand Promise:**  
"Beautiful documentation that doesn't suck"

---

## Visual Identity

### Logo System

**Primary Logo: Flame + Document**

The EmberDocs logo combines a stylized flame (representing the "ember" and warmth of the brand) with document/page elements. The flame is geometric and modern, not realistic or cartoonish.

**Logo Variations:**

1. **Full Logo** (flame + wordmark)
   - Use for: Marketing, headers, large displays
   - Minimum width: 120px

2. **Icon Only** (flame symbol)
   - Use for: Favicons, app icons, tight spaces
   - Minimum size: 32x32px

3. **Wordmark Only** (EmberDocs text)
   - Use for: Alternative horizontal layouts
   - When flame might be ambiguous

**Logo Construction:**

```
┌─────────────────────────────┐
│     🔥                      │  ← Flame icon
│   ╱   ╲                     │    (geometric, stylized)
│  ╱     ╲                    │
│ ────────                    │
│                             │
│ EmberDocs                   │  ← Wordmark (Inter Bold)
└─────────────────────────────┘
```

**Logo Colors:**
- Primary: Full color (purple-to-amber gradient)
- Monochrome: Single color (black or white)
- Reversed: White on dark backgrounds

**Clear Space:**
Maintain clear space around logo equal to the height of the flame element. No text, graphics, or other elements should appear within this area.

---

### Color Palette

**Primary Colors:**

```
Purple (Primary Brand)
Hex: #8B5CF6
RGB: 139, 92, 246
Use: Primary buttons, links, accents
```

```
Amber (Accent)
Hex: #F59E0B
RGB: 245, 158, 11
Use: Highlights, warnings, "ember glow"
```

**Secondary Colors:**

```
Deep Purple
Hex: #6D28D9
RGB: 109, 40, 217
Use: Hover states, dark mode accents
```

```
Light Purple
Hex: #C4B5FD
RGB: 196, 181, 253
Use: Backgrounds, subtle highlights
```

**Semantic Colors:**

```
Success: #10B981 (Emerald)
Warning: #F59E0B (Amber)
Error: #EF4444 (Red)
Info: #3B82F6 (Blue)
```

**Neutral Colors:**

```
Light Mode:
- Background: #FFFFFF
- Surface: #F9FAFB
- Border: #E5E7EB
- Text Primary: #111827
- Text Secondary: #6B7280
- Text Tertiary: #9CA3AF

Dark Mode:
- Background: #0F172A
- Surface: #1E293B
- Border: #334155
- Text Primary: #F1F5F9
- Text Secondary: #CBD5E1
- Text Tertiary: #94A3B8
```

**Gradients:**

```css
/* Primary Gradient (Purple to Amber) */
background: linear-gradient(135deg, #8B5CF6 0%, #F59E0B 100%);

/* Subtle Background Gradient */
background: linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%);

/* Dark Mode Gradient */
background: linear-gradient(180deg, #0F172A 0%, #1E293B 100%);
```

**Color Usage Guidelines:**

- Purple: Primary CTAs, active states, brand moments
- Amber: Secondary accents, highlights, warnings
- Never use both purple and amber equally (purple leads)
- Maintain 4.5:1 contrast ratio for accessibility
- Use neutrals for majority of UI
- Reserve brand colors for intentional moments

---

### Typography

**Primary Typeface: Inter**

```
Headings: Inter (Bold, Semibold)
Body: Inter (Regular, Medium)
Captions: Inter (Regular)

Weights:
- Regular (400)
- Medium (500)
- Semibold (600)
- Bold (700)
```

**Monospace Typeface: JetBrains Mono**

```
Code: JetBrains Mono (Regular, Medium)

Weights:
- Regular (400)
- Medium (500)
```

**Type Scale:**

```
Hero: 48px / 56px (3rem / 3.5rem)
H1: 36px / 44px (2.25rem / 2.75rem)
H2: 30px / 36px (1.875rem / 2.25rem)
H3: 24px / 32px (1.5rem / 2rem)
H4: 20px / 28px (1.25rem / 1.75rem)
H5: 16px / 24px (1rem / 1.5rem)
Body: 16px / 24px (1rem / 1.5rem)
Small: 14px / 20px (0.875rem / 1.25rem)
Tiny: 12px / 16px (0.75rem / 1rem)
```

**Line Height:**
- Headings: 1.2 - 1.3
- Body: 1.5 - 1.6
- Code: 1.6 - 1.7

**Letter Spacing:**
- Headings: -0.02em (tight)
- Body: 0 (normal)
- All caps: 0.05em (loose)

**Usage Guidelines:**

```css
/* Headings */
h1, h2, h3 {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ed-color-text-primary);
}

/* Body */
p {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  line-height: 1.6;
  color: var(--ed-color-text-secondary);
}

/* Code */
code, pre {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 400;
  line-height: 1.6;
}
```

---

### Spacing & Layout

**Spacing Scale (8px base):**

```
0: 0px
1: 4px (0.25rem)
2: 8px (0.5rem)
3: 12px (0.75rem)
4: 16px (1rem)
5: 20px (1.25rem)
6: 24px (1.5rem)
8: 32px (2rem)
10: 40px (2.5rem)
12: 48px (3rem)
16: 64px (4rem)
20: 80px (5rem)
24: 96px (6rem)
```

**Container Widths:**

```
Small: 640px (articles, narrow content)
Medium: 768px (default docs content)
Large: 1024px (wide layouts)
Full: 1280px (max application width)
```

**Grid System:**

```
Columns: 12
Gutter: 24px (1.5rem)
Margin: 16px mobile, 32px desktop
```

**Breakpoints:**

```
xs: 0px (mobile)
sm: 640px (large mobile)
md: 768px (tablet)
lg: 1024px (desktop)
xl: 1280px (large desktop)
2xl: 1536px (extra large)
```

---

### Border Radius

**Radius Scale:**

```
None: 0px
SM: 4px (0.25rem) - Small elements
Base: 8px (0.5rem) - Default
MD: 12px (0.75rem) - Cards, modals
LG: 16px (1rem) - Large cards
XL: 24px (1.5rem) - Hero elements
Full: 9999px - Pills, circles
```

**Usage:**
- Buttons: 8px (base)
- Cards: 12px (md)
- Modals: 12px (md)
- Code blocks: 8px (base)
- Inputs: 8px (base)
- Images: 8px (base)

---

### Shadows

**Shadow Scale:**

```css
/* SM */
box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* Base */
box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
            0 1px 2px 0 rgba(0, 0, 0, 0.06);

/* MD */
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* LG */
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* XL */
box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
```

**Usage:**
- Buttons: Base
- Cards (static): SM
- Cards (hover): MD
- Modals: LG
- Dropdowns: MD
- Search modal: XL

---

## UI Components

### Buttons

**Primary Button:**
```css
background: #8B5CF6;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font-weight: 600;
transition: all 0.2s;

&:hover {
  background: #7C3AED;
  transform: translateY(-1px);
  box-shadow: 0 4px 6px rgba(139, 92, 246, 0.3);
}
```

**Secondary Button:**
```css
background: transparent;
color: #8B5CF6;
border: 2px solid #8B5CF6;
padding: 12px 24px;
border-radius: 8px;
font-weight: 600;

&:hover {
  background: #F5F3FF;
}
```

**Ghost Button:**
```css
background: transparent;
color: #6B7280;
padding: 12px 24px;

&:hover {
  color: #111827;
  background: #F9FAFB;
}
```

### Cards

```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 12px;
padding: 24px;
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

&:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-color: #8B5CF6;
}
```

### Inputs

```css
background: #FFFFFF;
border: 2px solid #E5E7EB;
border-radius: 8px;
padding: 12px 16px;
font-size: 16px;

&:focus {
  border-color: #8B5CF6;
  outline: none;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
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
```

---

## Animation & Motion

### Timing Functions

```css
/* Fast - UI feedback */
transition: all 0.15s ease-out;

/* Base - Standard interactions */
transition: all 0.2s ease-in-out;

/* Slow - Emphasis, large movements */
transition: all 0.3s ease-in-out;
```

### Common Animations

**Fade In:**
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

animation: fadeIn 0.2s ease-out;
```

**Slide Up:**
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

animation: slideUp 0.3s ease-out;
```

**Pulse (on click):**
```css
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

animation: pulse 0.15s ease-out;
```

### Hover States

```css
/* Lift */
transform: translateY(-2px);
transition: transform 0.2s ease-out;

/* Brighten */
filter: brightness(1.05);
transition: filter 0.2s ease-out;

/* Expand */
transform: scale(1.02);
transition: transform 0.2s ease-out;
```

---

## Voice & Tone

### Brand Voice Characteristics

**Clear:** Simple language, no jargon unless necessary  
**Confident:** We know what we're talking about  
**Helpful:** Focus on solutions, not problems  
**Warm:** Friendly but not overly casual  
**Honest:** Don't overpromise, acknowledge limitations

### Writing Guidelines

**Do:**
- Use active voice
- Write short, scannable sentences
- Start with the most important information
- Use concrete examples
- Be specific ("in 30 seconds" vs "quickly")

**Don't:**
- Use corporate speak or buzzwords
- Over-explain simple concepts
- Make assumptions about user knowledge
- Use humor that might not translate
- Create unnecessary urgency

### Tone by Context

**Documentation:**
- Clear and instructional
- Step-by-step when appropriate
- Include "why" not just "how"
- Example: "EmberDocs automatically generates navigation from your folder structure, saving you from manually maintaining sidebar configs."

**Marketing:**
- Benefit-focused
- Specific and measurable
- Addresses pain points directly
- Example: "Documentation that doesn't suck. Setup in 30 seconds, works everywhere, respects privacy."

**Error Messages:**
- Explain what happened
- Suggest solution
- Provide next steps
- Example: "Could not find emberdocs.config.js. Run `npx emberdocs init` to create one."

**Success Messages:**
- Confirm action
- Brief and positive
- Provide next step if relevant
- Example: "✓ Site deployed successfully. View at https://my-docs.emberdocs.com"

---

## Content Examples

### Taglines

**Primary:**  
"Documentation that doesn't suck"

**Alternatives:**
- "Drop-in docs for indie devs"
- "Beautiful docs, zero config"
- "Markdown to docs in 30 seconds"
- "Documentation without the headache"

### Feature Descriptions

**Zero Config:**  
"Drop markdown files in a folder. EmberDocs handles the rest. No config files, no manual navigation setup, no deployment headaches. Just beautiful docs that work."

**Privacy First:**  
"Client-side search means no tracking, no external services, and no privacy compromises. Your users' searches stay on their devices."

**Git Native:**  
"Push to main, docs deploy automatically. Version tags become versioned docs. Changes show up without manual work."

### Call to Action Examples

```
Get Started →
Read the Docs →
View Demo →
Try EmberDocs →
Install Now →
See Examples →
```

---

## Asset Library

### File Naming Conventions

```
emberdocs-logo-full-color.svg
emberdocs-logo-full-mono.svg
emberdocs-logo-icon-color.svg
emberdocs-logo-wordmark.svg
emberdocs-screenshot-hero.png
emberdocs-feature-search.png
```

**Naming Pattern:**
`emberdocs-[type]-[variant]-[size].[ext]`

### Required Assets

**Logos:**
- Full logo (color, mono, reversed)
- Icon only (color, mono)
- Wordmark (color, mono)

**Screenshots:**
- Hero screenshot (1200x630)
- Feature screenshots (800x600)
- Mobile screenshots (375x812)

**Social:**
- Open Graph image (1200x630)
- Twitter card (1200x600)
- Favicon (32x32, 96x96, 180x180)

---

## Usage Examples

### Website Header

```html
<header>
  <img src="emberdocs-logo-full-color.svg" alt="EmberDocs">
  <nav>
    <a href="/docs">Docs</a>
    <a href="/examples">Examples</a>
    <a href="/pricing">Pricing</a>
  </nav>
  <button class="btn-primary">Get Started</button>
</header>
```

### Documentation Page

```html
<div class="docs-layout">
  <aside class="sidebar">
    <!-- Navigation -->
  </aside>
  <main class="content">
    <h1>Getting Started</h1>
    <p>EmberDocs makes it easy to create beautiful documentation.</p>
    <div class="code-block">
      <code>npx emberdocs init my-docs</code>
    </div>
  </main>
  <aside class="toc">
    <!-- Table of Contents -->
  </aside>
</div>
```

### Feature Card

```html
<div class="feature-card">
  <div class="icon">🔍</div>
  <h3>Instant Search</h3>
  <p>Client-side search returns results in under 50ms. No external services, no tracking.</p>
</div>
```

---

## Brand Don'ts

**Never:**
- Alter logo proportions or colors
- Use gradients where solid colors are specified
- Mix multiple visual styles
- Use clip art or stock illustrations
- Create variations of the logo
- Use EmberDocs in all caps (EMBERDOCS)
- Use outdated screenshots
- Make claims without data

---

## Accessibility

**Color Contrast:**
- Text on background: Minimum 4.5:1 ratio
- Large text (18pt+): Minimum 3:1 ratio
- UI components: Minimum 3:1 ratio

**Interactive Elements:**
- Minimum touch target: 44x44px
- Clear focus indicators
- Keyboard navigable
- Screen reader friendly

**Content:**
- Alt text for all images
- Semantic HTML
- Descriptive link text
- Proper heading hierarchy

---

## Contact & Support

**Brand Questions:**  
brand@emberdocs.com

**Design Resources:**  
https://github.com/emberdocs/brand

**Logo Download:**  
https://emberdocs.com/brand/logos.zip

---

## Licensing Messaging

### Correct Terminology

**Use these terms:**
- "Free to use forever"
- "Free to self-host"
- "Source-available"
- "View and study the code"
- "Proprietary core license"
- "Redistribution not permitted" (core framework)

**Avoid these terms:**
- "Open source" (core framework is proprietary)
- "AGPL-3.0" for the core framework
- "Fork and redistribute" (core redistribution is not permitted)

### Approved Messaging

**Homepage/Marketing:**
- "EmberDocs is free to self-host on your infrastructure"
- "Source code is available for viewing and study"
- "No limits. No fees. Free forever."

**Footer:**
- "EmberDocs • Free self-hosted documentation framework"

**Licensing Details:**
- "Core: proprietary source-available license"
- "Plugin SDK: GPLv3"
- "Hosted Service: Proprietary (optional premium offering)"
- "Full licensing details at emberdocs.com/licensing"

---

This brand guide ensures consistency across all EmberDocs touchpoints while maintaining the flexibility to grow and evolve.
