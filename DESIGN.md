---
name: Luminous Heritage
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.15em
spacing:
  container-max: 1440px
  edge-margin-desktop: 80px
  edge-margin-mobile: 24px
  gutter: 32px
  section-gap: 120px
  element-gap: 24px
---

## Brand & Style
The design system embodies the intersection of Milanese high-fashion minimalism and Maghrebian artisanal soul. It is built on a foundation of "Quiet Luxury"—where the quality of the white space speaks as loudly as the product itself. The target audience is the discerning global traveler and fashion connoisseur who values heritage, precision, and exclusivity.

The visual style is **Minimalist / Editorial**. It utilizes high-contrast aesthetics to create a sense of authority and timelessness. The "Silk" identity is reinforced through an extreme commitment to negative space, allowing product photography to act as the primary emotional driver. Subtle geometric motifs derived from Moroccan tilework (Zellij) are abstracted into hair-line strokes, serving as sophisticated accents rather than dominant patterns.

## Colors
The palette is strictly monochromatic to emphasize form and texture. 

- **Primary Black (#000000):** Used for all structural elements, primary typography, and iconography. It represents weight and permanence.
- **Pure White (#FFFFFF):** The canvas. Used for all primary backgrounds to ensure a "gallery" feel.
- **Soft Grey (#F9F9F9):** Used for subtle surface shifts, such as secondary sections, product cards, or hover states, providing a soft landing for the eye.
- **Accents:** High-contrast interactions only. No decorative colors are permitted; the "color" in the UI comes exclusively from product photography.

## Typography
The typography pairing establishes a tension between tradition and modernity. 

**Playfair Display** is used for headlines to evoke the editorial prestige of legacy fashion publications. For display sizes, tight letter spacing and low line-heights create a "masthead" effect.

**Hanken Grotesk** provides a clean, neutral counterpoint. It should be used for all functional text, descriptions, and UI controls. For labels and navigation items, use the `label-caps` style to mirror the look of high-end garment tags.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy with expanded margins to simulate the feel of a printed luxury lookbook.

- **Desktop:** 12-column grid with generous 80px outer margins. Content is often offset—for example, an image might span 7 columns while the descriptive text spans 3, leaving a 2-column "breathing room" between them.
- **Mobile:** 4-column grid. Margins are reduced to 24px, but vertical spacing (section-gap) remains high to maintain the premium feel.
- **Rhythm:** Use large vertical gaps (`section-gap`) between different content blocks to prevent the UI from feeling "app-like." Everything should feel paced and intentional.

## Elevation & Depth
In keeping with the minimalist aesthetic, this design system avoids traditional shadows. Depth is achieved through **Tonal Layers** and **Bold Outlines**.

- **Flat Stack:** Elements do not "float" above the page. Instead, they sit on the surface.
- **Structural Lines:** 1px solid black (#000000) lines are used to define boundaries for headers, footers, and product grids. These lines should be thin and precise.
- **Moroccan Geometry:** In select areas (like a navigation hover or a footer background), use a hair-line geometric pattern with 5% opacity black. This provides a tactile, "etched" quality without breaking the minimalist plane.

## Shapes
The shape language is strictly **Sharp (0px)**. 

Every UI element—from buttons and input fields to product images and containers—must have square corners. This architectural rigidity communicates precision, high-fashion formality, and Moroccan structural influence. The only circles permitted are for functional icons (e.g., a "close" button) or specific geometric pattern motifs.

## Components

- **Buttons:** Primary buttons are solid black rectangles with white `label-caps` text. Hover states invert the colors (white background with black border and text).
- **Product Cards:** No borders or shadows. The image occupies the full width of the card, with metadata (name, price) positioned underneath in a clean, left-aligned stack using `body-md` and `label-caps`.
- **Input Fields:** A single 1px black line at the bottom (underline style) rather than a full box. Labels float above in `label-caps`.
- **Navigation:** Top-tier navigation uses `label-caps`. The active state is indicated by a simple 1px underline.
- **Lists:** Items are separated by a 1px soft-grey (#E5E5E5) horizontal line that spans the full width of the container.
- **Iconography:** Use ultra-thin, stroke-based icons (1px weight). Avoid filled icons unless it is a primary action.
- **Featured Pattern:** A custom "Zellij Border" component—a 24px high horizontal strip containing a repetitive, minimal geometric line pattern—used to separate major editorial sections.