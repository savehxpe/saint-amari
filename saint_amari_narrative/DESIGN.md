---
name: Saint Amari Narrative
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#dac1bf'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a28c8a'
  outline-variant: '#544341'
  surface-tint: '#ffb3ad'
  primary: '#ffb3ad'
  on-primary: '#5a1a19'
  primary-container: '#4a0e0e'
  on-primary-container: '#cc726d'
  inverse-primary: '#954742'
  secondary: '#d3c5ad'
  on-secondary: '#382f1e'
  secondary-container: '#524835'
  on-secondary-container: '#c5b79f'
  tertiary: '#eeb9bd'
  on-tertiary: '#48272a'
  tertiary-container: '#3b1b1f'
  on-tertiary-container: '#ae8084'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#3d0506'
  on-primary-fixed-variant: '#77302d'
  secondary-fixed: '#f0e0c8'
  secondary-fixed-dim: '#d3c5ad'
  on-secondary-fixed: '#221b0b'
  on-secondary-fixed-variant: '#4f4533'
  tertiary-fixed: '#ffdadc'
  tertiary-fixed-dim: '#eeb9bd'
  on-tertiary-fixed: '#301216'
  on-tertiary-fixed-variant: '#623c40'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  lyric-accent:
    fontFamily: Libre Caslon Text
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

The design system is rooted in the "Cinematic Minimalism" movement, drawing inspiration from high-fashion editorial layouts and late-night R&B aesthetics. It evokes an atmosphere of intimacy and exclusivity, designed for a discerning audience that appreciates the intersection of soul music and luxury lifestyle.

The visual language prioritizes evocative imagery and negative space, allowing content to breathe with a premium, rhythmic cadence. By blending sharp editorial typography with soft, translucent layers, the UI creates a sense of depth and mystery—much like a smoke-filled jazz club or a high-end vinyl lounge. The emotional response is one of calm, sophistication, and timelessness.

## Colors

The palette is anchored in **Midnight Black (#0A0A0A)** to provide a deep, cinematic canvas that absorbs light and focuses attention on content. **Deep Burgundy (#4A0E0E)** serves as the primary brand expression, used for high-intent actions and moments of passion.

Contrast is introduced through **Champagne (#F7E7CE)** and **Soft Cream (#FFF9F5)**, which provide a warmth that stark white cannot achieve, mimicking the glow of vintage stage lights. **Muted Rose (#E8B4B8)** is reserved for subtle highlights, interactive states, and emotional accents in the interface, ensuring the overall mood remains sultry and refined.

## Typography

Typography in this design system is a play between rigid geometry and fluid elegance. **Playfair Display** is utilized for headlines to establish an authoritative, editorial presence. **Montserrat** provides a clean, functional counterpoint for body copy, ensuring legibility against dark backgrounds.

A unique "Lyric" style using **Libre Caslon Text Italic** is introduced for secondary narratives, quotes, and song lyrics, adding a human, soulful touch to the digital experience. All labels and metadata should use uppercase Montserrat with increased letter spacing to maintain a structured, organized feel amidst the expressive display type.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy for desktop to maintain the integrity of editorial compositions, while transitioning to a **Fluid Grid** for mobile devices. 

Key layouts utilize a 12-column structure with generous margins (64px) to emphasize the "luxury" feel of the interface. Spacing is intentional and expansive; section gaps are larger than traditional SaaS applications to create a sense of cinematic pacing. Content should never feel crowded. Use asymmetrical alignments to create visual rhythm, mimicking the syncopation of soul music.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows. 

1.  **Base Layer:** Midnight Black surface.
2.  **Mid Layer:** Semi-transparent surfaces (15-20% opacity) using Burgundy or Black with a 20px backdrop blur to create a "frosted glass" effect for player controls and navigation bars.
3.  **Top Layer:** Soft, diffused ambient shadows (Color: #000000, Blur: 40px, Opacity: 40%) are used sparingly on floating cards to separate them from the background.

Borders should be used as "ghost outlines"—extremely thin (1px) with low opacity (10-15%) Champagne color to define edges without breaking the visual flow.

## Shapes

The shape language is sophisticated and controlled. **Soft (0.25rem)** rounding is the standard for primary containers and inputs, providing a subtle hint of modernism without becoming too "bubbly" or playful. 

For high-fashion elements like call-to-action buttons or featured album art, a **Sharp (0px)** edge may be used to reinforce the editorial aesthetic. Circular shapes are reserved strictly for play/pause controls and artist avatars to create a clear functional distinction.

## Components

### Buttons
Primary buttons use the Burgundy background with Champagne text, featuring a subtle 1px border. The hover state should involve a slight expansion of the glow or a transition to a Soft Cream background. Secondary buttons are "ghost" style with Champagne outlines.

### Input Fields
Underline-only inputs or very lightly tinted glass containers are preferred to maintain a clean aesthetic. Focus states should transition the underline to Muted Rose.

### Cards
Cards for music or editorial content should use the glassmorphism effect. Images within cards should have a slight vignette or a darkened overlay to ensure typography remains legible.

### Lists
Tracklists and menu items use generous vertical padding (16px+) and subtle dividers. Use the `label-sm` typographic style for durations and metadata.

### Interactive Accents
Interactive elements should feature slow, eased transitions (300ms+) to mimic the smooth, lingering nature of an R&B melody.