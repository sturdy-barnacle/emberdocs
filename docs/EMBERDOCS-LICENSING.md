# EmberDocs Licensing Model

**Last Updated:** December 2025  
**Status:** Official

---

## Overview

EmberDocs uses a multi-license model designed to keep the core framework free for users while protecting intellectual property and enabling sustainable development.

**TL;DR:**
- **Core framework:** Free to use and self-host (source-available, cannot redistribute)
- **Plugin SDK:** GPLv3 (open source)
- **Hosted service:** Proprietary

---

## Core Framework License

### What You CAN Do

✅ **Use EmberDocs for free**
- Install on your own infrastructure
- Self-host on any server you control
- Use for personal projects
- Use for commercial projects
- Create documentation for unlimited sites
- View and study the source code

✅ **Customize for your needs**
- Modify the code for your installation
- Create custom themes
- Add custom features to your instance
- Use with your own branding

### What You CANNOT Do

❌ **Redistribute or sell**
- Cannot distribute the software to others
- Cannot sell copies of EmberDocs
- Cannot create a competing hosted service
- Cannot package it for others to download
- Cannot include it in other software distributions

❌ **Create derivative works for distribution**
- Cannot fork and redistribute
- Cannot rebrand and sell
- Cannot create "EmberDocs alternatives" using our code

### Important Notes

**Source-available vs Open Source:**
- You can VIEW the code (transparency)
- You can STUDY the code (learning)
- You can MODIFY the code (customization for your use)
- You CANNOT distribute modified versions

**This means:**
- Full transparency into what the software does
- Security through code review
- Ability to customize for your needs
- Protection against unauthorized redistribution

---

## Plugin SDK License

### GPLv3 (Open Source)

The plugin/extension SDK is licensed under GPLv3, which means:

✅ **You CAN:**
- Create plugins for EmberDocs
- Distribute your plugins
- Sell your plugins
- Open source your plugins
- Keep your plugins proprietary (your choice)

✅ **We provide:**
- Well-documented API
- TypeScript definitions
- Example plugins
- Plugin development tools

**Why GPLv3 for plugins?**
- Encourages ecosystem growth
- Allows developers to monetize plugins
- Protects plugin developers' rights
- Compatible with commercial use

---

## Hosted Service License

### Proprietary

The EmberDocs hosted/SaaS offering is proprietary software.

**What this means:**
- Managed hosting service is our exclusive offering
- Cannot create competing hosted services using our code
- Premium features (AI search, advanced analytics) are proprietary

**Pricing:**
- Free self-hosted: $0 forever
- Premium hosted: $15/month or $150/year

---

## Comparison to Other Models

### EmberDocs vs Traditional Open Source (MIT/Apache)

| Aspect | EmberDocs | MIT/Apache |
|--------|-----------|------------|
| Free to use | ✅ Yes | ✅ Yes |
| View source code | ✅ Yes | ✅ Yes |
| Modify for own use | ✅ Yes | ✅ Yes |
| Self-host | ✅ Yes | ✅ Yes |
| Redistribute | ❌ No | ✅ Yes |
| Sell copies | ❌ No | ✅ Yes |
| Fork and compete | ❌ No | ✅ Yes |

### EmberDocs vs Proprietary (GitBook, ReadMe)

| Aspect | EmberDocs | Proprietary SaaS |
|--------|-----------|------------------|
| Free tier | ✅ Full-featured | ⚠️ Limited |
| Self-host | ✅ Yes | ❌ No |
| View source | ✅ Yes | ❌ No |
| Lock-in | ✅ None (markdown) | ❌ High |
| Hosted option | ✅ Optional | ✅ Required |

### Similar Models in the Wild

**EmberDocs is similar to:**
- **Elasticsearch** (pre-2021): Free to use, source-available, cannot provide as service
- **MongoDB** (SSPL): Free to use, source-available, restrictions on hosted offerings
- **Sentry** (BSL): Free to use, source-available, time-limited before going open source

**Key difference:**
EmberDocs is SIMPLER - we're not trying to prevent cloud providers from hosting it. We just want to build a sustainable business while keeping it free for users.

---

## Why This Licensing Model?

### 1. Keep It Free for Users

**Problem:** We want everyone to use EmberDocs for free, forever.

**Solution:** Core framework is free to install and use. No limits on pages, users, or sites.

### 2. Prevent Unauthorized Redistribution

**Problem:** Bad actors could take our code, rebrand it, and sell it.

**Solution:** Source-available license prevents redistribution while maintaining transparency.

### 3. Enable Sustainable Business

**Problem:** Open source projects often struggle with funding.

**Solution:** Premium hosted service provides revenue while keeping self-hosted free.

### 4. Encourage Ecosystem Growth

**Problem:** Developers need to extend EmberDocs for their use cases.

**Solution:** GPLv3 plugin SDK enables a healthy plugin ecosystem.

### 5. Build Trust Through Transparency

**Problem:** Users want to know what code is running.

**Solution:** Source-available means full transparency and security auditing.

---

## Frequently Asked Questions

### Can I use EmberDocs for my company's documentation?

**Yes!** Install it on your servers and use it freely. No licensing fees, no restrictions.

### Can I modify EmberDocs to fit my needs?

**Yes!** Customize it however you want for your own installation.

### Can I see the source code?

**Yes!** All code is viewable on GitHub. Study it, audit it, learn from it.

### Can I create plugins for EmberDocs?

**Yes!** The plugin SDK is GPLv3. Create and distribute plugins freely.

### Can I sell EmberDocs consulting services?

**Yes!** Help others install, configure, and customize EmberDocs. This is encouraged.

### Can I create a hosted EmberDocs service for my clients?

**No.** You can install it on each client's infrastructure, but cannot provide it as a multi-tenant hosted service.

### Can I fork EmberDocs and create "BetterDocs"?

**No.** You cannot redistribute the code under a different name or brand.

### What if I want to contribute code?

**Great!** Contributions are welcome. Contributors grant us the right to use their contributions under our license.

### Can I use EmberDocs if I'm a competitor?

**Yes!** Even competitors can use EmberDocs for their own documentation.

### What if EmberDocs discontinues development?

The source code remains available. You can continue using your installed version indefinitely.

---

## License Compatibility

### Can I use EmberDocs with:

**Other software on my server?**
✅ Yes - no restrictions on what else runs on your infrastructure

**GPL software?**
✅ Yes - you're not redistributing EmberDocs, so no conflict

**Commercial software?**
✅ Yes - use it for commercial documentation freely

**SaaS products?**
✅ Yes - document your SaaS product with EmberDocs

**Client projects?**
✅ Yes - install on each client's infrastructure

---

## Getting Started

### For Users (Free Self-Hosted)

```bash
# Install EmberDocs
npx emberdocs init my-docs

# Self-host on your infrastructure
# No license fees, no restrictions on use
```

### For Plugin Developers (GPLv3)

```bash
# Access the plugin SDK
npm install @emberdocs/plugin-sdk

# Create your plugin
# Distribute/sell freely under GPLv3
```

### For Premium Hosted Users

```
# Sign up at emberdocs.com
# No installation needed
# $15/month or $150/year
```

---

## Legal Notice

This licensing document provides an overview of EmberDocs licensing. For the complete legal license text, see:

- **Core Framework:** [LICENSE](../LICENSE) (in repository root)
- **Plugin SDK:** [LICENSE-PLUGIN-SDK.txt] (GPLv3) - Coming soon
- **Terms of Service:** [TERMS.txt] - Coming soon

For licensing questions: legal@emberdocs.com

---

## Summary

**EmberDocs licensing in one sentence:**

*Free to use and self-host forever with full source visibility, but you can't redistribute it or create competing hosted services.*

**Why this is good for users:**

✅ Free forever (not "free trial")  
✅ Full-featured (not "crippled free tier")  
✅ Transparent (view all source code)  
✅ Customizable (modify for your needs)  
✅ No lock-in (markdown files are yours)  
✅ Sustainable (funded by optional hosted service)

---

**Questions?** Contact legal@emberdocs.com
