# License Options Analysis

**Date:** 2025-01-15  
**Current License:** Proprietary core license (source-available)  
**Status:** Historical - proprietary licensing was chosen and implemented

> **NOTE: This document is historical. EmberDocs core uses a proprietary source-available license. See [EMBERDOCS-LICENSING.md](../EMBERDOCS-LICENSING.md) for current licensing information.**

---

## Current License Summary

**EmberDocs Proprietary License:**
- ✅ Free to use and self-host
- ✅ Source-available (can view/study code)
- ✅ Can modify for own use
- ❌ Cannot redistribute
- ❌ Cannot sell or create competing services
- ❌ Cannot fork/rebrand

**Goal:** Keep code free for users, but prevent redistribution and competing services.

---

## Open Source License Options with Attribution

### 1. MIT License

**Attribution Requirements:**
- Must include copyright notice and license text
- Simple, permissive requirement

**Pros:**
- ✅ Very permissive - allows commercial use, modification, distribution
- ✅ Simple and widely understood
- ✅ Compatible with most other licenses
- ✅ No copyleft requirements

**Cons:**
- ❌ **Too permissive** - allows redistribution and competing services
- ❌ No protection against forks/rebranding
- ❌ Anyone can sell it or create SaaS competitors

**Verdict:** ❌ **Not suitable** - too permissive, doesn't meet your goals

---

### 2. Apache License 2.0

**Attribution Requirements:**
- Must include copyright notice
- Must include license text
- Must include NOTICE file (if provided)
- Must state significant changes made

**Pros:**
- ✅ Explicit attribution requirements
- ✅ Patent grant included
- ✅ Well-established and respected
- ✅ Clear change attribution requirement

**Cons:**
- ❌ **Too permissive** - allows redistribution and competing services
- ❌ No protection against forks/rebranding
- ❌ Anyone can sell it or create SaaS competitors

**Verdict:** ❌ **Not suitable** - too permissive, doesn't meet your goals

---

### 3. GNU General Public License (GPL) v3

**Attribution Requirements:**
- Must include copyright notice
- Must include full license text
- Must state changes made and date
- Must preserve license notices

**Pros:**
- ✅ Strong attribution requirements
- ✅ Copyleft - derivative works must be GPL
- ✅ Prevents proprietary forks
- ✅ Well-established and legally tested

**Cons:**
- ❌ **Copyleft requirement** - derivative works must be GPL
- ❌ Can still be redistributed (as long as it's GPL)
- ❌ Can still be forked and rebranded (as long as it's GPL)
- ❌ **Doesn't prevent competing services** - someone could create a GPL SaaS competitor
- ❌ More complex than permissive licenses

**Verdict:** ⚠️ **Partially suitable** - provides attribution and prevents proprietary forks, but doesn't prevent redistribution or competing services

---

### 4. Common Public Attribution License (CPAL)

**Attribution Requirements:**
- Must display attribution notice
- Attribution must be "reasonably calculated to inform the public"
- Based on MPL 2.0 with attribution clause

**Pros:**
- ✅ Explicit attribution requirement
- ✅ Weak copyleft (file-level, not project-level)
- ✅ Allows proprietary extensions
- ✅ Designed for attribution needs

**Cons:**
- ❌ Still allows redistribution
- ❌ Still allows competing services
- ❌ Less common/well-known
- ❌ Attribution display requirement may be burdensome

**Verdict:** ⚠️ **Partially suitable** - better attribution than MIT/Apache, but still too permissive

---

### 5. AGPL (Affero GPL) v3

**Attribution Requirements:**
- Same as GPL v3
- Plus: Must provide source code to network users

**Pros:**
- ✅ Strong attribution
- ✅ Strong copyleft
- ✅ **Prevents SaaS competitors** - requires source code for network services
- ✅ Well-established

**Cons:**
- ❌ **Very restrictive** - even using it as a service requires open sourcing
- ❌ Still allows redistribution (as long as it's AGPL)
- ❌ Can still be forked and rebranded (as long as it's AGPL)
- ❌ May discourage adoption

**Verdict:** ⚠️ **Partially suitable** - prevents SaaS competitors but very restrictive, still allows redistribution

---

## Comparison Table

| License | Attribution | Redistribution | Competing Services | Fork/Rebrand | Copyleft |
|---------|-------------|----------------|-------------------|-------------|----------|
| **Current (Proprietary)** | ✅ Required | ❌ Blocked | ❌ Blocked | ❌ Blocked | N/A |
| **MIT** | ✅ Required | ✅ Allowed | ✅ Allowed | ✅ Allowed | None |
| **Apache 2.0** | ✅ Required | ✅ Allowed | ✅ Allowed | ✅ Allowed | None |
| **GPL v3** | ✅ Required | ✅ Allowed* | ✅ Allowed | ✅ Allowed* | Strong |
| **CPAL** | ✅ Required | ✅ Allowed | ✅ Allowed | ✅ Allowed | Weak |
| **AGPL v3** | ✅ Required | ✅ Allowed* | ❌ Blocked | ✅ Allowed* | Strong |

*Allowed only if derivative work is also licensed under the same license

---

## Recommendation

### Option 1: Keep Current Proprietary License ✅ **RECOMMENDED**

**Why:**
- Meets all your goals (free use, no redistribution, no competing services)
- Source-available provides transparency
- Allows modifications for own use
- Protects commercial interests

**Trade-offs:**
- Not "open source" (OSI definition)
- May limit adoption from open-source-only users
- Requires custom license management

---

### Option 2: Dual License (Proprietary + GPL)

**Approach:**
- Core framework: Keep proprietary license
- Consider: Release some components under a separate open-source license for community (only if demand emerges)

**Pros:**
- Best of both worlds
- Community can contribute to GPL components
- Core remains protected

**Cons:**
- More complex to manage
- Need clear boundaries between licenses

---

### Option 3: Switch to AGPL v3

**Only if:**
- You're willing to allow redistribution (as long as it's AGPL)
- You're willing to allow forks/rebranding (as long as it's AGPL)
- Preventing SaaS competitors is the primary concern
- You want to be "fully open source"

**Trade-offs:**
- ✅ Prevents SaaS competitors
- ✅ Strong attribution
- ❌ Still allows redistribution
- ❌ Still allows forks/rebranding
- ❌ Very restrictive (may limit adoption)

---

## Questions to Consider

1. **Is "open source" status important?**
   - If yes: Consider AGPL or dual licensing
   - If no: Current license is fine

2. **Is preventing redistribution critical?**
   - If yes: Keep proprietary or use AGPL (with copyleft)
   - If no: MIT/Apache might work

3. **Is preventing competing services critical?**
   - If yes: Keep proprietary or use AGPL
   - If no: GPL might work

4. **Is preventing forks/rebranding critical?**
   - If yes: Keep proprietary
   - If no: Any open source license allows this

5. **Do you want to allow community contributions?**
   - If yes: Consider dual licensing or AGPL
   - If no: Current license is fine

---

## Conclusion

**For your stated goals (free use, no redistribution, no competing services, no forks):**

✅ **Keep the current proprietary license** - It's the only option that meets all your requirements.

**If you're willing to compromise:**

⚠️ **AGPL v3** - Prevents SaaS competitors but still allows redistribution and forks (as long as they're AGPL).

❌ **MIT/Apache/GPL** - Too permissive, don't meet your goals.

---

## Next Steps

1. **Decision:** Choose license based on priorities
2. **If keeping proprietary:** No changes needed
3. **If switching to AGPL:**
   - Replace LICENSE file with AGPL v3 text
   - Update package.json license field
   - Update documentation
   - Update NOTICES.md if needed
4. **If dual licensing:** Create clear boundaries and documentation

---

**Note:** This analysis is for informational purposes. Consult with a legal professional before making licensing decisions.

