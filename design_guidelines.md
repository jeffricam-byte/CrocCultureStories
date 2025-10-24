# The Croc Culture - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from high-end digital magazines like Vogue, Conde Nast Traveler, and Harper's Bazaar - publications that balance editorial sophistication with digital accessibility.

## Typography System

**Primary Headings**: Playfair Display (Serif)
- Hero Headlines: 64px - 72px, font-weight 700
- Section Headers: 48px - 56px, font-weight 600
- Article Titles: 32px - 40px, font-weight 600
- Card Headlines: 24px - 28px, font-weight 600

**Body & UI Text**: Montserrat (Sans-serif)
- Body Copy: 16px - 18px, font-weight 400, line-height 1.7
- Navigation: 14px, font-weight 500, letter-spacing 1px (uppercase)
- Category Labels: 12px, font-weight 600, letter-spacing 1.5px (uppercase)
- Metadata: 14px, font-weight 400

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6, p-8
- Section spacing: py-16, py-20, py-24
- Grid gaps: gap-6, gap-8, gap-12
- Container max-width: max-w-7xl

**Grid Structure**:
- Article grids: 3 columns desktop (grid-cols-3), 2 columns tablet (md:grid-cols-2), 1 column mobile
- Featured content: Asymmetric 2-column (60/40 split)
- Category pages: 4 columns for compact cards, 2-3 for featured

## Component Library

### Navigation
**Primary Header**:
- Fixed top navigation with backdrop blur
- Logo centered or left-aligned: "THE CROC CULTURE" in Montserrat, uppercase, letter-spacing 2px
- Main menu: Lifestyle, Travel, Beauty, Entertainment (horizontal, uppercase)
- Right-aligned: Search icon, Menu hamburger (mobile)
- Thin gold underline (1px) on hover for menu items
- Height: 80px desktop, 64px mobile

### Hero Section
**Magazine Hero** (Full-width, 85vh):
- Large background image showcasing luxury lifestyle aesthetic
- Overlay gradient for text readability
- Centered content: Site tagline in Playfair Display (40px)
- Gold accent line (2px, 60px width) as divider
- Subtle scroll indicator at bottom
- Image suggestion: High-end fashion/travel scene with sophisticated composition

### Article Cards
**Standard Card**:
- Image ratio: 3:4 for portrait orientation
- Content padding: p-6
- Category badge: Gold background, black text, 12px uppercase
- Article title: Playfair Display, 24px
- Metadata row: Author, date, read time (light gray icons)
- Hover: Subtle scale transform (1.02), gold border highlight (2px)

**Featured Card** (Larger format):
- Image ratio: 16:9 or 4:3
- Overlay text on image bottom third
- Title: 32px - 40px Playfair
- Blurred background panel behind text for readability

### Category Sections
**Section Structure**:
- Section header with category name (Playfair, 48px)
- Gold accent line (3px, 100px) beneath header
- "View All" link aligned right with arrow icon
- Grid of 3-4 article cards
- Spacing: mb-20 between sections

### Article Page Layout
**Hero Image**: Full-width, 60vh
**Content Container**: max-w-3xl, centered
**Article Header**:
- Category badge
- Title (Playfair, 48px - 56px)
- Author byline with small circular photo
- Publication date and read time
- Gold divider line

**Body Content**:
- Optimal reading width (max-w-prose)
- Generous line-height (1.7)
- Pull quotes: Playfair italic, 24px, gold left border (4px)
- Image placements: Full-width within prose container
- Subheadings: Playfair, 32px

### Footer
**Multi-Column Layout** (4 columns desktop, stack mobile):
- Column 1: Logo and tagline
- Column 2: Quick links (Categories, About, Contact)
- Column 3: Newsletter signup (email input + gold button)
- Column 4: Social media icons (Instagram, Pinterest, Twitter)
- Bottom bar: Copyright, Privacy Policy, Terms
- Gold accent line (1px) above bottom bar

## Images

**Required Images**:
1. **Hero Background**: Luxury lifestyle scene - sophisticated travel destination, high-end fashion, or elegant interior (Full-width, 85vh)
2. **Article Card Thumbnails**: 3:4 portrait ratio for standard cards, 16:9 for featured
3. **Category Headers**: Small decorative images for each category section
4. **Article Page Hero**: Full-width featured image per article (16:9 ratio, 60vh)

**Image Treatment**:
- Slight desaturation filter for cohesive aesthetic
- Gold overlay tint (5% opacity) on hover for article thumbnails
- Maintain high quality, editorial photography style

## Interactions & Microanimations

**Minimal, Purposeful Motion**:
- Card hover: transform scale(1.02), 300ms ease
- Navigation items: Gold underline slide-in, 200ms
- Page transitions: Subtle fade, 150ms
- Button hovers: Subtle gold glow, 250ms
- Scroll reveals: Fade-up for article cards (stagger 50ms)

**Button Treatments**:
- Primary (CTA): Gold background, black text, subtle shadow
- Secondary: Black border, transparent background, white/black text
- On images: Blurred background (backdrop-blur-md), white text, no hover changes to blur

## Accessibility
- Text contrast ratios: Minimum 4.5:1 for body, 3:1 for large text
- Focus indicators: Gold outline (2px) for keyboard navigation
- Skip to content link in header
- Alt text for all editorial images
- Semantic HTML5 structure

## Design Principles
1. **Editorial Elegance**: Prioritize readability and visual hierarchy
2. **Luxe Minimalism**: Strategic use of gold accents, generous whitespace
3. **Image-First**: High-quality photography as primary visual element
4. **Sophisticated Restraint**: Animations used sparingly, purposefully
5. **Hierarchical Navigation**: Clear content categorization and discovery