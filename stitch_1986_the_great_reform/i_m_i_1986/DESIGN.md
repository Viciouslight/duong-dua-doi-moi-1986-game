---
name: Đổi Mới 1986
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353435'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c5c6ca'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8f9194'
  outline-variant: '#44474a'
  surface-tint: '#c6c6c9'
  primary: '#c6c6c9'
  on-primary: '#2f3133'
  primary-container: '#1a1c1e'
  on-primary-container: '#838486'
  inverse-primary: '#5d5e61'
  secondary: '#d8c4a2'
  on-secondary: '#3b2f17'
  secondary-container: '#55472d'
  on-secondary-container: '#c9b695'
  tertiary: '#ffb4ac'
  on-tertiary: '#690007'
  tertiary-container: '#410003'
  on-tertiary-container: '#ea4b44'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e5'
  primary-fixed-dim: '#c6c6c9'
  on-primary-fixed: '#1a1c1e'
  on-primary-fixed-variant: '#454749'
  secondary-fixed: '#f5e0bd'
  secondary-fixed-dim: '#d8c4a2'
  on-secondary-fixed: '#241a05'
  on-secondary-fixed-variant: '#52452b'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ac'
  on-tertiary-fixed: '#410003'
  on-tertiary-fixed-variant: '#92030f'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353435'
typography:
  stamp-lg:
    fontFamily: Public Sans
    fontSize: 40px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: 0.1em
  document-body:
    fontFamily: Newsreader
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  terminal-data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  button-label:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.02em
spacing:
  unit: 4px
  margin-page: 48px
  gutter-dossier: 24px
  stack-tight: 8px
  stack-loose: 32px
---

## Brand & Style

The design system is rooted in the "Đổi Mới" era of 1986 Vietnam, a pivotal transition from bureaucratic central planning to a burgeoning market economy. The aesthetic is a high-fidelity blend of **Tactile Skeuomorphism** and **Brutalist Retro-Tech**. It evokes the tension between heavy, ink-stained state bureaucracy and the flickering, neon-green promise of early computing.

The UI should feel physical, heavy, and slightly worn. The target audience is invited to feel like a mid-level official seated at a wooden desk, surrounded by stacks of manila folders and a humming CRT monitor. Every interaction should feel consequential, like pressing a mechanical switch or stamping a permanent record.

Key visual pillars include:
- **Atmospheric Decay:** Film grain, dust motes, and subtle CRT scanlines overlay all digital interfaces.
- **Bureaucratic Weight:** Deep shadows and weathered paper textures provide a grounded, physical presence.
- **Technological Dissonance:** Glowing data readouts superimposed over traditional stationery.

## Colors

The palette is divided into two distinct realms: the **Physical Surface** and the **Digital Glow**.

- **Base Tones:** "Deep Charcoal Black" (#1A1C1E) serves as the primary void, representing the shadows of a dim office or the glass of an unpowered monitor. "Weathered Paper Beige" (#D9C5A3) is the primary surface for documents and dossier folders.
- **Official Accents:** "Official Ink Red" (#B22222) is reserved for stamps, urgent headers, and high-level state warnings. It should look slightly desaturated and uneven, like drying ink.
- **Data Terminal:** "CRT Green" (#32CD32) and "Monochrome Amber" (#FFB000) are used exclusively for active data, text on screens, and glowing indicators. These colors must have a slight outer glow effect to simulate phosphor bleed.

## Typography

This design system utilizes a contrast between state-issued authority and typewriter utility.

- **Public Sans (Stamps & Headers):** Used for primary headings and buttons. It must be styled to look like stamped ink—distressed edges, slight rotation (1-3 degrees), and varying opacity to mimic an uneven ink pad application.
- **Newsreader (Documents):** While not a monospace typewriter font, it provides the "literary" and "official document" feel required for long-form reports and dossiers, providing high legibility with a vintage serif character.
- **Inter (The Machine):** Used for terminal readouts and technical labels. It acts as the "utility" font, rendered in all-caps when displaying system data or coordinates to mimic early computer BIOS outputs.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model that mimics a physical desktop. Elements are often "stacked" or "layered" rather than perfectly aligned to a modern digital grid.

- **The Desktop Workspace:** The main container is centered with wide margins, creating the sense of a document sitting on a desk.
- **Offset Alignment:** To enhance the analog feel, secondary UI elements (like sticky notes or paperclips) should be offset from the main grid by 4-8px increments.
- **Rhythm:** Use a strict 4px base unit for internal component padding, but allow for organic, loose spacing (32px+) between major structural blocks to avoid a "crowded" modern web look.

## Elevation & Depth

Depth is communicated through **Tactile Layering** and **Glassmorphism**.

1.  **Layer 0 (The Void):** The charcoal black background, often textured with film grain.
2.  **Layer 1 (The Surface):** Weathered paper folders and metal desk surfaces. These use hard, short shadows (4px offset, 0 blur) to feel flat and heavy.
3.  **Layer 2 (The Interface):** Glass terminal screens. These use **Glassmorphism** with a heavy backdrop blur (20px+) and a subtle green tint. This represents the computer screen sitting "above" the paperwork.
4.  **Layer 3 (The Overlay):** High-priority stamps and physical toggles. These use ambient shadows with a slightly higher spread to indicate they are being "held" or "pressed" onto the surface.

## Shapes

The design system favors **Sharp (0)** corners for all document-based and terminal-based UI to reflect the rigid nature of paper and early hardware.

- **Circular Exceptions:** Navigation elements and physical "toggle" buttons are perfectly circular to mimic industrial hardware switches of the 1980s. 
- **Distressed Edges:** While the mathematical bounding box is sharp, the visual rendering of "paper" elements should include subtle "torn" or "deckled" edge masks to break the perfect digital line.

## Components

- **The Red Stamp (Navigation/Action):** Primary actions and navigation links are styled as circular or rectangular ink stamps. On hover, the "ink" should slightly bleed. On click, the stamp should physically "press" down (scale 0.95).
- **The Analog Meter (Progress Bars):** Progress is shown via needle-dial meters or "burning fuses." A fuse progress bar is a dark line that disappears into a "spark" (CRT glow) as it completes.
- **Terminal Input:** Text fields resemble flickering terminal command lines. They feature a blocky, blinking cursor in CRT Green.
- **Dossier Cards:** Information is grouped in folders. These cards feature a "tab" at the top with a hand-written or typewritten label.
- **Glass Overlays:** Modals and tooltips use a frosted, scanline-textured glass effect. Content behind them should be blurred but retain its primary color shapes.
- **Physical Toggles:** Radio buttons and checkboxes are styled as heavy industrial plastic switches with a "click" sound effect implied by a high-contrast shadow shift when toggled.