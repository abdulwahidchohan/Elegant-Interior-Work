# Design System Specification: The Architectural Monograph

## 1. Overview & Creative North Star

### Creative North Star: "The Digital Monograph"
This design system is not a standard interface; it is a curated editorial experience. Inspired by high-end architectural monographs and boutique interior design journals, it prioritizes structural integrity, purposeful "empty" space, and a rhythmic cadence of content. We are moving away from the "app-like" feel of rounded corners and heavy shadows toward a sophisticated, grid-governed environment that feels both permanent and airy.

The system breaks the "template" look through **intentional asymmetry**. By leveraging the tension between oversized typography and vast white space, we create a sense of luxury. Elements do not just sit on a page; they are anchored to a rigorous architectural grid, creating a feeling of "Structured Editorial" excellence.

---

## 2. Colors

The palette is rooted in architectural materials: stone, plaster, obsidian, and the singular, high-contrast warmth of EIW Orange.

### Color Strategy
- **Primary Focus:** Use `primary` (#b02f00) and `primary_container` (#ff5722) sparingly. These are "industrial accents"—think of them as the signature steel beam or a designer chair in a neutral room.
- **Surface Neutrals:** The foundation relies on `surface` (#faf9f7) and `surface_container` tiers. This creates a tactile, paper-like quality.

### The "No-Line" Rule
Explicitly prohibited: 1px solid borders used for general sectioning or layout containment. To separate sections, designers must use **Background Color Shifts**. For example, a `surface_container_low` (#f4f3f1) section should sit flush against a `surface` (#faf9f7) background. The change in tone is the boundary.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper. 
- Use `surface_container_lowest` (#ffffff) for high-priority interactive cards.
- Use `surface_container_high` (#e9e8e6) for utility sidebars or recessed content areas.
Nesting these tones creates depth without the visual clutter of lines.

### Signature Textures & Glassmorphism
To avoid a "flat" digital feel, main CTAs or Hero sections may use a subtle linear gradient transitioning from `primary` to `primary_container`. For floating navigation or overlays, use **Glassmorphism**: a semi-transparent `surface` color with a 20px-30px backdrop blur to allow underlying interior photography to bleed through softly.

---

## 3. Typography

Typography is our primary architectural material. We use a high-contrast scale to establish an authoritative voice.

- **The Headline Voice (Epilogue/Clash Display):** Our display and headline styles use architectural sans-serifs. These should be set with tight letter-spacing (-2% to -4%) to feel like a masthead. 
    - *Display-LG (3.5rem):* Reserved for hero moments and section starts.
- **The Informational Voice (Manrope/DM Sans):** Our body and label styles focus on legibility and "technical" precision. 
    - *Body-MD (0.875rem):* The workhorse for descriptions.
    - *Label-SM (0.6875rem):* Used for metadata, always in uppercase with +10% letter spacing to mimic architectural blueprints.

**Hierarchy Tip:** Always pair a `display-md` headline with a `label-md` uppercase kicker above it to create the "Editorial" look.

---

## 4. Elevation & Depth

We reject traditional skeuomorphism. Depth is achieved through **Tonal Layering** and ambient light.

### The Layering Principle
Stack surface tiers to create "soft lift." A `surface_container_lowest` card on a `surface_dim` background provides all the separation required for a premium feel.

### Ambient Shadows
If an element must float (e.g., a modal or a primary action button), use **Ambient Shadows**. 
- **Blur:** 40px to 60px.
- **Opacity:** 4% - 6%.
- **Color:** Use a tinted version of `on_surface` (Rich Obsidian) rather than pure black to keep the shadow feeling "airy."

### The "Ghost Border" Fallback
Where containment is required for accessibility, use a **Ghost Border**: `outline_variant` at 15% opacity. It should be felt, not seen. **Never** use 100% opaque borders except for hairline decorative accents in the grid.

---

## 5. Components

### Buttons
- **Primary:** 0px border radius. Background `primary`. Text `on_primary`. No shadow. Use a subtle 1px "Ghost Border" of `white` at 20% on the inside for a "beveled" editorial look.
- **Secondary:** 0px border radius. `outline` hairline border (1px).
- **Tertiary:** Text only, `primary` color, heavy weight, accompanied by a hairline underline that expands on hover.

### Input Fields
- **Styling:** Remove the "box" feel. Use a `surface_variant` background with a bottom-only hairline `outline`. 
- **State:** On focus, the bottom hairline transitions to `primary` (Orange).
- **Labels:** Use `label-md` in `muted_stone` (#8A8A85), positioned strictly above the input, never floating inside.

### Cards & Lists
- **Rule:** **No Divider Lines.** 
- Use vertical white space (64px, 80px, or 128px) to separate content blocks.
- For lists, use alternating background tones (`surface` to `surface_container_low`) to define rows.

### Chips
- **Selection:** Rectangular (0px radius). Unselected: `surface_container_high`. Selected: `primary` with `on_primary` text. This mimics fabric swatches.

### Additional Component: The "Gallery Grid"
A bespoke layout component for this system. It uses a 12-column grid where images are intentionally offset (e.g., Image 1 spans cols 1-7, Image 2 spans cols 8-12 but is pushed down 100px). This breaks the "Bootstrap" look and feels like a custom-designed book layout.

---

## 6. Do's and Don'ts

### Do
- **Do** embrace the "0px Radius." Every corner must be a sharp 90-degree angle to maintain the architectural theme.
- **Do** use "Inconvenient White Space." Large gaps between elements signal that the brand is not "cramming" for attention—it is confident.
- **Do** use the `primary` Orange for interaction cues only (buttons, active states, links).

### Don't
- **Don't** use standard "Drop Shadows." They look cheap. Use tonal shifts or ambient blurs.
- **Don't** center-align long-form text. Editorial design is almost always left-aligned to a grid axis.
- **Don't** use icons with rounded caps. Ensure all iconography is "Linear" or "Sharp" style to match the 0px radius of the UI.
- **Don't** use dividers. If you feel the need for a line, add 40px of white space instead.