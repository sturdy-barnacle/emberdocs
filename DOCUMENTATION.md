# EmberDocs Documentation Index

**Last Updated:** 2026-01-02  
**Purpose:** Complete reference guide to all documentation in the EmberDocs repository

---

## Quick Navigation

- **[Developer Documentation](#developer-documentation)** - Technical specs, guides, and development resources
- **[User Documentation](#user-documentation)** - Setup, deployment, and usage guides
- **[Example Documentation](#example-documentation)** - Sample docs used for testing and demonstration
- **[Root-Level Documentation](#root-level-documentation)** - Project overview and contributor guidelines

---

## Framework Development Documentation

Located in `framework-docs/` - Documentation for **developing the EmberDocs framework itself** (for contributors).

**For users installing EmberDocs**, see [User Documentation](#user-documentation) below.

### Technical Specifications (`framework-docs/specs/`)

| Document | Description | Size |
|----------|-------------|------|
| [EMBERDOCS-TECHNICAL-SPEC.md](framework-docs/specs/EMBERDOCS-TECHNICAL-SPEC.md) | Complete technical overview, architecture, and system design | ~28KB |
| [EMBERDOCS-ROADMAP.md](framework-docs/specs/EMBERDOCS-ROADMAP.md) | 16-week development timeline and phased plan | ~18KB |

### Development Guides (`framework-docs/guides/`)

| Document | Description | Purpose |
|----------|-------------|---------|
| [ARCHITECTURE-DECISIONS.md](framework-docs/guides/ARCHITECTURE-DECISIONS.md) | Architecture Decision Log (ADL) - "Why" behind major technical choices | Reference locked decisions |
| [DEVELOPMENT-STANDARDS.md](framework-docs/guides/DEVELOPMENT-STANDARDS.md) | Universal development standards (code style, testing, Git workflow) | Coding guidelines |
| [DEV-SETUP-VERIFICATION.md](framework-docs/guides/DEV-SETUP-VERIFICATION.md) | Local environment setup checklist and verification steps | Onboarding |
| [FEATURE-DEPENDENCIES.md](framework-docs/guides/FEATURE-DEPENDENCIES.md) | Dependency graphs, critical path analysis, risk matrix | Planning |

### Planning Documents (`framework-docs/planning/`)

| Document | Description |
|----------|-------------|
| [mvp_phase01of02.md](framework-docs/planning/mvp_phase01of02.md) | Phase 01 detailed deliverables (D1.1-D1.9) |
| [mvp_phase02of02.md](framework-docs/planning/mvp_phase02of02.md) | Phase 02 detailed deliverables (D2.1-D2.9) |
| [cli_tool_implementation.md](framework-docs/planning/cli_tool_implementation.md) | CLI tool design and implementation plan |
| [deferred_frontmatter_ui_editor.md](framework-docs/planning/deferred_frontmatter_ui_editor.md) | Deferred feature documentation |

### Progress Logs (`framework-docs/progress/`)

Daily work logs following format: `YYYY_MM_DD.md` or `YYYY_MM_DD_description.md`

**Recent logs:**
- [2025_12_27.md](framework-docs/progress/2025_12_27.md)
- [2025_12_24.md](framework-docs/progress/2025_12_24.md)
- [2025_12_24_ux_improvements.md](framework-docs/progress/2025_12_24_ux_improvements.md)
- [2025_12_23_progress.md](framework-docs/progress/2025_12_23_progress.md)

### Other Framework Docs (`framework-docs/`)

| Document | Description |
|----------|-------------|
| [README.md](framework-docs/README.md) | Overview of framework development documentation |
| [PROJECT-OVERVIEW.md](framework-docs/PROJECT-OVERVIEW.md) | Complete package overview and framework architecture |
| [USER-STORIES.md](framework-docs/USER-STORIES.md) | User personas and stories for framework planning |
| [EMBERDOCS-LICENSING.md](framework-docs/EMBERDOCS-LICENSING.md) | Licensing model and terms |
| [ACCESSIBILITY-AUDIT.md](framework-docs/ACCESSIBILITY-AUDIT.md) | Accessibility audit results and compliance |

---

## User Documentation

Located in `dev-docs/` - Setup, deployment, and usage guides for **users installing and using EmberDocs**.

**Note:** This is separate from framework development documentation (see [Framework Development Documentation](#framework-development-documentation) above).

| Document | Description |
|----------|-------------|
| [Setup.md](dev-docs/Setup.md) | Installation and initial configuration |
| [Deployment.md](dev-docs/Deployment.md) | Production deployment instructions |
| [Quick-Reference.md](dev-docs/Quick-Reference.md) | User quick reference (common commands, troubleshooting) |

**Naming Convention:** Title Case (e.g., `Setup.md`, `Deployment.md`, `Quick-Reference.md`)

---

## Example Documentation

Located in `docs/examples/` - Sample documentation files used for testing and demonstration.

These files are served as example content in the documentation site and follow standard markdown with YAML frontmatter.

**Structure:**
- `docs/examples/index.md` - Homepage
- `docs/examples/getting-started/` - Getting started guides
- `docs/examples/guides/` - Usage guides
- `docs/examples/api-reference/` - API reference documentation
- `docs/examples/deep/` - Deep nesting examples

**Note:** These are example files, not developer documentation. They demonstrate how users would structure their own documentation.

---

## Root-Level Documentation

Project overview and contributor guidelines at repository root.

| Document | Description | Audience |
|----------|-------------|----------|
| [README.md](README.md) | Project overview, quick start, features | Everyone |
| [AGENTS.md](AGENTS.md) | Contributing guidelines and workflow | Contributors |
| [claude.md](claude.md) | Detailed contributor guidelines | Contributors |
| [CHANGELOG.md](CHANGELOG.md) | Version history and changes | Everyone |
| [packages/cli/README.md](packages/cli/README.md) | Command line tool that checks articles against code | Developers |
| [NOTICES.md](NOTICES.md) | Third-party license notices | Legal/Compliance |
| [LICENSE](LICENSE) | Core framework license | Everyone |

---

## Brand & Design Documentation

Located in `brand/` and `mockups/` directories.

### Brand (`brand/`)

| Document | Description |
|----------|-------------|
| [EMBERDOCS-STYLE-GUIDE.md](brand/EMBERDOCS-STYLE-GUIDE.md) | Complete design system (colors, typography, components) |
| [emberdocs-brand-guidelines.md](brand/emberdocs-brand-guidelines.md) | Logo usage and brand identity |

### Mockups (`mockups/`)

| Directory | Description |
|-----------|-------------|
| `mockups/ui/` | Application UI screen designs |
| `mockups/landing/` | Marketing landing page variations |
| `mockups/bw/` | Black and white mockups |

See [UI-MOCKUPS-GUIDE.md](mockups/ui/UI-MOCKUPS-GUIDE.md) and [LANDING-MOCKUPS-GUIDE.md](mockups/landing/LANDING-MOCKUPS-GUIDE.md) for details.

---

## Naming Conventions

### Framework Development Documentation (`framework-docs/`)

**Format:** ALL CAPS with hyphens  
**Examples:**
- `ARCHITECTURE-DECISIONS.md`
- `DEVELOPMENT-STANDARDS.md`
- `EMBERDOCS-TECHNICAL-SPEC.md`

**Organization:**
- `framework-docs/specs/` - Technical specifications
- `framework-docs/guides/` - Development guides
- `framework-docs/planning/` - Phase plans and planning docs
- `framework-docs/progress/` - Daily progress logs

### User Documentation (`dev-docs/`)

**Format:** Title Case with hyphens  
**Examples:**
- `Setup.md`
- `Deployment.md`
- `Quick-Reference.md`

### Example Documentation (`docs/examples/`)

**Format:** kebab-case (standard markdown naming)  
**Examples:**
- `getting-started.md`
- `basic-usage.md`
- `api-reference.md`

---

## Finding Documentation

### By Purpose

**Getting Started:**
1. [README.md](README.md) - Project overview and quick start
2. [dev-docs/Setup.md](dev-docs/Setup.md) - Installation and configuration
3. [dev-docs/Quick-Reference.md](dev-docs/Quick-Reference.md) - Common commands and troubleshooting

**Deploying:**
1. [dev-docs/Deployment.md](dev-docs/Deployment.md) - Deploy to Vercel, Netlify, or self-hosted

**Customizing:**
1. [brand/EMBERDOCS-STYLE-GUIDE.md](brand/EMBERDOCS-STYLE-GUIDE.md) - Themes, colors, and branding
2. [brand/emberdocs-brand-guidelines.md](brand/emberdocs-brand-guidelines.md) - Logo usage

**Contributing (for framework contributors):**
1. [AGENTS.md](AGENTS.md) - Contributing workflow
2. [framework-docs/README.md](framework-docs/README.md) - Framework development docs overview
3. [framework-docs/guides/DEVELOPMENT-STANDARDS.md](framework-docs/guides/DEVELOPMENT-STANDARDS.md) - Coding standards
4. [framework-docs/guides/DEV-SETUP-VERIFICATION.md](framework-docs/guides/DEV-SETUP-VERIFICATION.md) - Development setup

---

## Documentation Maintenance

### When to Update

- **Framework Development Docs** (`framework-docs/`): When developing the framework itself
  - Technical Specs (`framework-docs/specs/`): When architecture or API changes
  - Architecture Decisions (`framework-docs/guides/ARCHITECTURE-DECISIONS.md`): When making major technical decisions
  - Progress Logs (`framework-docs/progress/`): Daily (end of work day)
- **User Docs** (`dev-docs/`): When features change or new setup steps added
- **README.md**: When project overview or quick start changes

### Cross-References

All documentation should cross-reference related documents. Use relative paths:
- `framework-docs/specs/EMBERDOCS-TECHNICAL-SPEC.md` (framework development)
- `framework-docs/guides/ARCHITECTURE-DECISIONS.md` (framework development)
- `dev-docs/Setup.md` (user-facing)
- `dev-docs/Quick-Reference.md` (user-facing)

---

## Quick Reference

**Most Frequently Used:**
- [README.md](README.md) - Start here
- [dev-docs/Setup.md](dev-docs/Setup.md) - Installation and configuration
- [dev-docs/Quick-Reference.md](dev-docs/Quick-Reference.md) - Common commands and troubleshooting
- [dev-docs/Deployment.md](dev-docs/Deployment.md) - Deployment guide

**For New Users:**
1. Read [README.md](README.md) for overview
2. Follow [dev-docs/Setup.md](dev-docs/Setup.md) for installation
3. Bookmark [dev-docs/Quick-Reference.md](dev-docs/Quick-Reference.md) for common tasks
4. See [dev-docs/Deployment.md](dev-docs/Deployment.md) when ready to deploy

**For Contributors:**
1. Read [AGENTS.md](AGENTS.md) for contributing guidelines
2. See [framework-docs/README.md](framework-docs/README.md) for framework development docs
3. Follow [framework-docs/guides/DEV-SETUP-VERIFICATION.md](framework-docs/guides/DEV-SETUP-VERIFICATION.md) for development setup

---

**Last Updated:** 2026-01-02  
**Maintained by:** EmberDocs Team

