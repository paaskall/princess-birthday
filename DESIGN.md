# DESIGN.md: Kalsarinda Interactive Birthday Storybook (8 Januari)

## Design Read
Reading this as: interactive personal birthday storybook and keepsake playground for Kalsarinda celebrating January 8, in a Coquette Stationery & Kawaii Strawberry-Milk visual language, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

- **ENERGY 3 (Bold & Expressive)**: Opens with an untieable pink satin gift curtain, showcases Kalsarinda's childhood-to-now comparison slider front and center, and turns her 24 photos + Malino roadtrip video into a tactile slideshow and swipeable 3D polaroid deck.
- **RHYTHM 3 (Asymmetric, mixed interactive rooms)**: Each chapter is a distinct interactive toy rather than a template web section: Ribbon Gift Curtain -> Childhood-to-Now Slider & Countdown -> Multi-mode Photo Slideshow / 3D Card Deck / Malino Camcorder -> Scratch-Off Pink Foil Card & 3D Wax Envelope -> 5-Candle Strawberry Cake & Wish Jar -> Tear-Off Date Coupons, connected by a floating Storybook Dock.
- **MOTION 3 (Choreographed & tactile)**: Spring-physics card tosses, ribbon curtain parting, smooth comparison wipe, canvas foil scratching, 3D envelope unfolding, candle flames with smoke puff and confetti burst, plus global pause control and full `prefers-reduced-motion` support.

## Color System (R-29 & R-25 WCAG AA)
Fixed Daylight Blush Stationery theme chosen to fulfill the pink coquette-kawaii brief (R-21).
- Neutrals: Paper Cream `#FFF8F9`, Pure Paper `#FFFFFF`, Blush Warm `#FFF1F5`, Cocoa Ink `#3B232C`, Muted Plum `#6D4C57`.
- Core Colors (2): Strawberry Milk Blush (`#FDE2EA` / `#F7C6D6`), Coquette Rose (`#E76B94`).
- Deliberate Accent (1): Cherry Berry (`#B8295C`).

## Typography (R-06)
- Display Serif: `Playfair Display` (editorial coquette warmth).
- Body Sans: `Nunito` (rounded kawaii clarity in Indonesian).
- Handwritten Note: `Caveat` (polaroid captions and personal signatures).

## Identity Motif
- Satin Ribbon Bow & Scalloped Stationery Edge repeated across the gift curtain, slider handle, slideshow frame, envelope seal, cake, and dock.

## Major Decision Reasons (R-31)
- **Color**: Pink stationery cream + blush + cherry accent satisfies Kalsarinda's favorite color with verified WCAG AA contrast.
- **Layout**: Interactive multi-room storybook with floating dock replaces standard vertical website templates.
- **Interactive Modules**: Childhood-to-now comparison slider highlights her childhood photo (`photo-22.jpeg`); Slideshow + 3D Swipeable Card Deck brings all 24 photos to life; Scratch-off canvas card creates tactile delight; Malino video sits in a dedicated camcorder card.
- **Glassmorphism (R-10)**: Frosted cream backdrop used strictly on at most 2 elements (compact top bar and floating bottom Storybook Dock).
- **Shadow (R-12)**: Elevation shadows applied selectively to physical stationery pieces (cards, envelopes, deck, dock, modal).
- **Animations (R-19)**: Every animation serves a direct tactile interaction, with explicit Pause controls for slideshow autoplay and ambient petals (R-39).
