---
name: Laiagen Intelligence
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#4a4452'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#7b7483'
  outline-variant: '#ccc3d4'
  surface-tint: '#6f46b9'
  primary: '#340075'
  on-primary: '#ffffff'
  primary-container: '#4c1d95'
  on-primary-container: '#b994ff'
  inverse-primary: '#d3bbff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#242729'
  on-tertiary: '#ffffff'
  tertiary-container: '#3a3d3f'
  on-tertiary-container: '#a5a8aa'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ebdcff'
  primary-fixed-dim: '#d3bbff'
  on-primary-fixed: '#260059'
  on-primary-fixed-variant: '#572ba0'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

This design system targets high-net-worth commercial investors and institutional analysts. The aesthetic is defined as **Premium SaaS Dashboard** with a focus on high-fidelity data visualization and effortless navigation. 

The visual narrative blends **Minimalism** with subtle **Glassmorphism** to create a sense of depth and proprietary technology. It avoids the dense, claustrophobic feel of traditional financial spreadsheets in favor of a "breathable" workspace. The emotional response should be one of confidence, precision, and technological superiority. 

Key stylistic pillars:
- **Depth through Translucency:** Uses frosted surfaces to separate global navigation from the workspace.
- **Data Clarity:** Prioritizes information hierarchy, ensuring that "The Bottom Line" (ROI, IRR) is immediately visible.
- **Refined Professionalism:** A balanced mix of deep institutional tones and vibrant modern accents.

## Colors

The palette is engineered for prolonged analytical sessions, utilizing a high-comfort background with strategic high-contrast focal points.

- **Primary (Deep Purple):** Represents authority and the "Intelligence" aspect of the brand. Used for primary actions, active states, and brand-heavy components.
- **Secondary (Mint Green):** Used exclusively for growth indicators, positive financial trends, and accent elements that require user attention without the weight of the primary purple.
- **Background (Soft Slate):** A slightly cool-toned off-white (#F8FAFC) that reduces eye strain compared to pure white.
- **Typography (Dark Gray):** A deep charcoal (#1E293B) provides optimal legibility while feeling softer and more modern than pure black.

## Typography

The system utilizes a tri-font strategy to balance personality with utility.

1.  **Plus Jakarta Sans** is the voice of the brand, used for headings and prominent UI anchors. Its soft, modern curves humanize the complex data.
2.  **Inter** handles the heavy lifting of body text and interface elements, chosen for its exceptional legibility and systematic feel.
3.  **JetBrains Mono** is reserved for tabular data, currency figures, and mathematical outputs. The monospaced nature ensures that numbers align perfectly in vertical columns, aiding quick scanability of financial reports.

Mobile adjustments focus on reducing the scale of large display headers to ensure calculator inputs remain above the fold.

## Layout & Spacing

This design system employs a **Fluid Grid** with a strict 8px baseline. The layout is structured around a persistent left-hand navigation rail (collapsed or expanded) and a centered workspace.

- **Layout Model:** A 12-column grid for desktop. Financial inputs should typically span 4 columns, while primary charts and summaries span 8 or 12 columns.
- **White Space:** Ample "breathing room" is mandatory. Group related calculator inputs into logical sections separated by at least 48px (stack-lg) to prevent cognitive overload.
- **Mobile Adaptivity:** On mobile, the 12-column grid collapses to 1 column. Horizontal scrolling is strictly forbidden for tables; instead, use card-based summaries or prioritized column visibility.

## Elevation & Depth

Hierarchy is established through a combination of **Tonal Layering** and **Glassmorphism**.

- **Level 0 (Background):** Soft Slate (#F8FAFC).
- **Level 1 (Cards/Panels):** Pure White (#FFFFFF) with a very soft, diffused shadow (0px 4px 20px rgba(0,0,0,0.04)). Use a subtle 1px border (#E2E8F0) to define edges.
- **Level 2 (Modals/Dropdowns):** Glassmorphic effect. Background: white at 80% opacity with a 12px backdrop blur. This provides a "high-tech" feel and keeps the user grounded in the dashboard context.
- **Shadow Character:** Shadows are never black; they use a hint of the primary purple to maintain a "premium" feel.

## Shapes

The shape language is consistently **Rounded**, conveying a modern and accessible SaaS feel.

- **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
- **Container Elements:** Main dashboard sections and primary data cards use a 1rem (16px) radius to create a distinct "pod" look.
- **Selection Indicators:** Use a pill-shaped (full radius) geometry for tags, status indicators (e.g., "Active", "Pending"), and toggle switches.

## Components

### Buttons
- **Primary:** Deep Purple fill with White text. Bold, 16px padding.
- **Secondary:** Mint Green ghost button (outline only) for secondary actions or growth-related functions.
- **State Changes:** On hover, primary buttons should increase in shadow depth and slightly darken (10%).

### Input Fields
- Avoid traditional boxes. Use a "Soft Field" style: a light gray background (#F1F5F9) with a 1px bottom border that transforms into a Primary Purple 2px border on focus. Label fonts must use `label-sm`.

### Cards
- Cards are the primary container for the calculator. Each card should focus on one investment metric group (e.g., "Acquisition Costs").
- Headers within cards should be separated by a subtle divider.

### Data Tables
- **Anti-Excel:** No vertical grid lines. Use horizontal zebra-striping with a very faint tint of primary purple (#F5F3FF).
- **Sticky Headers:** Always lock the header row and the first column (Metric Name) during scroll.
- **Typography:** All numerical data must use `label-md` (JetBrains Mono).

### Chips & Tags
- Used for property types (Office, Retail, Multi-family). Use a subtle background fill (10% opacity of primary) with 100% opacity text.

### Progress & Status
- Use Mint Green for positive progress bars and financial health indicators.