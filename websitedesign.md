Canva Art Shop - Comprehensive Website Design System
1. Executive Overview
The Canva Art Shop is a digital-first e-commerce marketplace for creating and selling digital art assets. This design system adapts Apple's minimalist design philosophy to create an elegant, accessible platform that prioritizes discovery, curation, and seamless transactions for digital art assets.

Core Design Principles
Clarity: Art assets speak for themselves; interface gets out of the way
Focus: Single accent color (Action Blue #0066cc) for all interactive elements
Hierarchy: Surface alternation and typography create visual rhythm
Delight: Subtle micro-interactions make purchasing intuitive and enjoyable
Inclusive: Accessible typography and spacing ensure all artists can browse and buy
2. Color Palette & Adaptation for Art Shop
Primary Color System
Token	Value	Usage	Art Shop Context
Action Blue	#0066cc	All buttons, links, interactive elements, CTA	Add to cart, Subscribe, Purchase buttons
Background (Light)	#ffffff	Primary page background	Clean canvas for art display
Background Dark	#f5f5f5	Surface alternation, cards (non-interactive)	Gallery tiles, pricing cards
Text Primary	#1d1d1d	Headlines, body copy, critical text	Product titles, artist names, descriptions
Text Secondary	#666666	Secondary information, metadata	Licensing info, price, upload date
Border Subtle	#e5e5e5	Dividers, input borders, section separation	Gallery grid lines, modal separators
Success Green	#34c759	Success states, checkmarks, validation	Purchase confirmation, download success
Alert Red	#ff3b30	Warnings, errors, destructive actions	Stock alerts, licensing warnings
Canvas Beige	#f9f6f2	Featured collections background	Artist spotlight sections
Dark Mode Variants
Background Dark Mode: #1d1d1d
Surface Dark Mode: #2d2d2d
Text on Dark: #ffffff
Text Secondary Dark: #a0a0a0
Color Application in Art Shop Context
Hero & Discovery
Background: White (#ffffff) with Art Beige (#f9f6f2) accent sections
Action Blue buttons for "Browse Gallery", "Start Creating"
Subtle shadows only on product imagery
Product Grid
Alternating white/light gray cards (surface alternation without decoration)
Action Blue accents for "Add to Cart", "Wishlist", "Quick View"
1px border (#e5e5e5) on cards for subtle definition
Product Detail Page
White background for asset preview
Success Green for in-stock indicators
Alert Red for stock warnings ("Only 3 licenses remaining")
Action Blue for licensing/pricing CTAs
Checkout Flow
White background for trust and clarity
Success Green for form validation
Alert Red for errors
Action Blue for "Complete Purchase"
3. Typography System
Typography Hierarchy
Style	Weight	Size	Line-Height	Letter-Spacing	Usage
Display Large	600	48px	56px	-0.37px	Homepage hero title "Sell Your Digital Art"
Display Base	600	34px	41px	-0.21px	Page titles, collection names
Headline	600	24px	29px	-0.12px	Section headers, artist names
Subheadline	400	20px	24px	0px	Card headers, product titles
Body Large	400	17px	26px	-0.12px	Product descriptions, artist bios
Body Base	400	17px	26px	0px	Primary body copy, instructions
Caption	400	13px	18px	0.2px	Pricing, metadata, timestamps
Label Bold	600	13px	18px	0.2px	Button labels, badges, tags
Small	300	12px	16px	0.3px	Secondary metadata, fine print
Font Stack
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif;
Typography Application in Art Shop
Product Listings
Title: Subheadline (20px/600) - "Modern Abstract Vector Pack"
Artist: Caption (13px/400) - "by Sarah Chen"
Price: Label Bold (13px/600) - "$29.99"
Description: Body Base (17px/400) - Visible on hover/detail view
Product Detail
Main Title: Display Base (34px/600) - Full product name
Artist Bio: Body Large (17px/400) - "Sarah is a digital artist focusing on vector design..."
License Information: Caption (13px/400) - "Personal + Commercial Use"
File Details: Small (12px/300) - "12 PSD files • 500MB • Last updated 2 weeks ago"
Checkout
Section Headers: Headline (24px/600) - "Billing Address"
Form Labels: Label Bold (13px/600) - "Email Address"
Helper Text: Small (12px/300) - "We'll send your download link here"
Error Messages: Caption (13px/400) text-color: Alert Red - "Please enter a valid email"
Artist Dashboard
Stats: Display Base (34px/600) - "2,847" (earnings, sales count)
Stat Label: Subheadline (20px/400) - "Total Revenue"
Section Title: Headline (24px/600) - "Recent Sales"
4. Layout & Grid System
Responsive Breakpoints (Mobile-First)
Breakpoint	Width	Context	Column Count	Gutter
Small Phone	419px	iPhone SE	1	16px
Phone	640px	iPhone 12	1-2	16px
Tablet Portrait	734px	iPad Mini	2	20px
Tablet Landscape	833px	iPad Landscape	3	24px
Small Desktop	1068px	Small MacBook	4	24px
Desktop	1440px+	Content lock, max-width	6	24px
Spacing Tokens (8px Base Unit)
Token	Value	Usage
xxs	4px	Micro-spacing, tight grouping
xs	8px	Component internal padding
sm	12px	Button padding (y-axis)
md	16px	Card internal padding, section gaps
lg	24px	Component spacing, grid gaps
xl	32px	Major section spacing
2xl	48px	Feature section padding
section	80px	Full-bleed section vertical padding
Core Sections
1. Navigation Header (64px fixed)
[Logo] [Search] [Navigation] [User Menu] [Cart]
Padding: 16px 24px
Shadow: None (uses border-bottom: 1px #e5e5e5)
2. Hero Section (Mobile: 360px | Desktop: 600px)
Background: White with Art Beige accent stripe
Content: Display Large headline + Body Large subtitle
CTA: Action Blue button (w: 160px, h: 48px)
Padding: 80px 24px
Image: Atmospheric photography of art/creativity (full-bleed on desktop, constrained on mobile)
Shadow: Only on imagery - rgba(0, 0, 0, 0.22) 3px 5px 30px
3. Product Grid
Desktop (1440px)

6 columns, 24px gutter
Card dimensions: 220px × 280px (image) + 80px (text)
Total card height: 360px
Tablet (833px)

3 columns, 24px gutter
Card dimensions: 240px × 300px (image) + 90px (text)
Mobile (640px)

2 columns, 16px gutter
Card dimensions: Full width / 2 - gutter/2
Product Card Structure

┌─────────────────────┐
│   Image Preview     │  (with drop shadow)
│   rgba(0,0,0,0.22)  │
│   3px 5px 30px      │
├─────────────────────┤
│ Product Title       │  Subheadline 20px
│ Artist • Price      │  Caption 13px
│ ⭐ 4.8 (234)        │  Caption 13px
├─────────────────────┤
│ [Add to Cart]       │  Action Blue button
│ [❤ Wishlist]        │  Icon button
└─────────────────────┘
4. Product Detail Page Layout
Desktop (1440px)

60% left: Large image preview with zoom
40% right: Product info, pricing, licensing, CTAs
Full-width reviews section below (80px padding)
Mobile (640px)

Full-width image (sticky header on scroll)
Full-width product info below
Sticky CTA button at bottom
5. Artist Profile Section
Background: Canvas Beige (#f9f6f2)
Content:
  - Artist avatar (80px circular)
  - Artist name (Headline 24px/600)
  - Bio (Body Base 17px/400)
  - Stats row: Sales • Revenue • Followers
  - [Follow Artist] button (Action Blue)
Padding: 48px 24px
6. Collections Grid
Similar to product grid but:

Larger cards (320px × 200px on desktop)
Background image overlay with gradient
Floating text with artist count and item count
5. Component Library (Art Shop Specific)
Button Styles
Primary Button (Action Blue)

Background: #0066cc
Text: White, Label Bold 13px
Padding: 12px 24px
Border-radius: 6px
Active state: transform: scale(0.95)
Hover: opacity: 0.8
Disabled: opacity: 0.5
Secondary Button (Outline)

Background: Transparent
Border: 1px #0066cc
Text: #0066cc, Label Bold 13px
Padding: 12px 24px
Active state: transform: scale(0.95)
Icon Button (Wishlist, Share)

Size: 44px × 44px (touch target)
Icon: 24px × 24px centered
Background: Transparent
Hover: Background #f5f5f5
Active state: transform: scale(0.95)
Add to Cart Button (CTA)

Background: #0066cc
Text: "Add to Cart", Label Bold 13px white
Padding: 16px 32px
Width: Full on mobile, 160px on desktop
Position: Fixed bottom on mobile, within card/detail on desktop
Card Components
Product Card

Border: 1px #e5e5e5
Border-radius: 12px
Background: #ffffff
Hover: 
  - Box-shadow: 0 1px 3px rgba(0,0,0,0.1)
  - Transform: translateY(-2px)
Padding: 0 (image), 16px (text section)
Pricing Card

Background: #f5f5f5
Border-radius: 12px
Padding: 24px
Title: Headline 24px/600
Price: Display Base 34px/600 (Action Blue)
Features: Body Base 17px/400
CTA: Primary button (full width)
Artist Feature Card

Background: Canvas Beige #f9f6f2
Border-radius: 12px
Padding: 32px 24px
Image: 80px circular avatar
Name: Headline 24px/600
Bio: Body Base 17px/400
Stats: Caption 13px with dividers
CTA: Secondary button
Form Components
Input Field

Background: #ffffff
Border: 1px #e5e5e5
Border-radius: 6px
Padding: 12px 16px
Font: Body Base 17px
Placeholder: Text Secondary #666666
Focus: 
  - Border: 2px #0066cc
  - Box-shadow: 0 0 0 3px rgba(0,102,204,0.1)
Error state:
  - Border: 2px #ff3b30
  - Helper text below in Alert Red
Select Dropdown

Background: #ffffff
Border: 1px #e5e5e5
Border-radius: 6px
Padding: 12px 16px
Icon: Chevron down #666666
Checkbox (License Selection)

Size: 20px × 20px
Border-radius: 4px
Checked: Background #0066cc, white checkmark
Label: Body Base 17px, positioned right (12px gap)
Badge Components
License Badge

Background: Canvas Beige #f9f6f2
Text: Caption 13px/600 #1d1d1d
Padding: 4px 12px
Border-radius: 12px
Examples: "Personal Use", "Commercial", "Standard License", "Extended"
Status Badge

Available: Success Green #34c759
Limited: Alert Red #ff3b30
Popular: Action Blue #0066cc
Text: Label Bold 13px white
Padding: 4px 12px
Border-radius: 12px
Position: Top-right corner of product card
6. User Journey Map: Art Buyer Experience
Journey Phase 1: Discovery
Touchpoint: Homepage

User lands on hero with "Explore Digital Art Marketplace"
Sees featured collections (6 artist spotlight tiles)
Browsable categories below the fold
Call-to-action: "Browse All Assets"
User Actions

Scroll through hero section (3 sec)
Click on featured collection OR search for specific style
Apply filters (category, price, license type)
Emotional State: Curious, inspired Time to engagement: < 30 seconds

Journey Phase 2: Browse & Evaluate
Touchpoint: Product Grid / Category Page

Infinite scroll or pagination with 12-24 items per view
Quick filters available: Price, License Type, Rating, Newest
Product cards show: Image, Title, Artist, Price, Rating
User Actions

Filter by budget ("Under $20")
Filter by license type ("Commercial Use")
Scroll through results
Click "Quick View" on product card OR click product to detail page
Emotional State: Evaluating, filtering mental list Time spent: 3-5 minutes (typical session)

Journey Phase 3: Product Evaluation
Touchpoint: Product Detail Page

Large preview of main asset
Secondary image carousel / file preview
Right sidebar: License info, pricing, artist profile, reviews
Key details: File types, dimensions, color modes, last updated
User Actions

View multiple preview images
Read product description
Review licensing terms (read modal or expandable)
Check artist reviews / credibility
View similar products from artist
Decide to: Add to cart, Add to wishlist, or leave
Emotional State: Confident, informed, ready to purchase or save for later Time spent: 2-3 minutes (engaged) or < 30 sec (just browsing)

Journey Phase 4: Add to Cart / Wishlist
Touchpoint: Add to Cart Modal / Confirmation

Modal: "License Selection" with 2-3 options (Personal, Commercial, Extended)
Price displayed for each license tier
Action Blue button: "Add to Cart"
Option to "Add to Wishlist" instead
Continue shopping button
User Actions

Select appropriate license type
Click "Add to Cart"
See confirmation toast: "Added to cart! View cart or continue shopping"
Choose to continue browsing or go to cart
Emotional State: Committed, ready to complete purchase Time spent: < 1 minute

Journey Phase 5: Cart Review
Touchpoint: Shopping Cart Page

List all items with: Image thumbnail, title, artist, license, price
Quantity selector (usually 1 for digital assets)
Subtotal, tax, total displayed
Promo code input field
[Proceed to Checkout] button
[Continue Shopping] link
User Actions

Review all items
Remove any items if needed
Apply promo code (optional)
Review total price
Click "Proceed to Checkout"
Emotional State: Final confirmation, price sensitive Time spent: 1-2 minutes

Journey Phase 6: Checkout
Touchpoint: Checkout Flow (3 steps)

Step 1: Billing Address

Email field (pre-filled if logged in)
Name, Address, Country fields
Save address checkbox
[Next] button
Step 2: Payment Information

Card number, expiry, CVV fields
Billing address same as shipping (auto-checked)
[Next] button
Step 3: Order Review

Order summary (items, total)
Estimated delivery of download links: "Immediately after purchase"
License agreement checkbox (required)
[Complete Purchase] button
User Actions

Enter or confirm email
Enter billing address
Enter payment information
Review order
Accept license agreement
Click "Complete Purchase"
Emotional State: Slightly anxious (about payment), ready to acquire asset Time spent: 3-5 minutes

Journey Phase 7: Purchase Confirmation & Download
Touchpoint: Confirmation Page + Email

On-page confirmation

Success message: "Thank you for your purchase!"
Order number displayed
Download link(s) to purchased assets
Email receipt link
Option to: View my purchases, Continue shopping, Leave review
Email Confirmation

Subject: "Your Canva Art Shop Purchase - [Order #]"
Download links (available for 30 days)
License information summary
Artist information and contact
Support contact information
User Actions

Click download link immediately (or save email for later)
Extract/import files into design software
Leave rating and review (encouraged but optional)
Emotional State: Satisfied, excited to use asset, grateful for smooth process Time spent: < 2 minutes on page, then continued via email

Journey Phase 8: Post-Purchase Engagement (Optional)
Touchpoint: Email & Account Dashboard

Email Follow-ups

Day 1: "Here's how to use your new asset" (tutorial link)
Day 7: "More assets from this artist you might like"
Day 30: "New collections you might enjoy"
Account Dashboard

"My Purchases" section showing all acquired assets
License information for each
Re-download links
Leave/edit review option
Share asset with others (social sharing)
User Actions

View my purchases any time
Re-download assets as needed
Leave reviews to support creators
Explore recommendations
Emotional State: Invested in platform, discovering more creators Time spent: Ongoing engagement

7. Key User Flows & Wireframes
Flow 1: First-Time Visitor Discovery to Purchase
Homepage
    ↓
Browse (Search / Filter)
    ↓
Product Grid / Search Results
    ↓
Click Product Card
    ↓
Product Detail Page
    ↓
Select License Type
    ↓
Add to Cart
    ↓
View Cart (optional)
    ↓
Checkout (3 steps)
    ↓
Confirmation + Download
Flow 2: Wishlist Workflow
Product Detail Page
    ↓
Click "Add to Wishlist" (heart icon)
    ↓
[Saved!] Toast confirmation
    ↓
[Later] User navigates to Account → My Wishlist
    ↓
Browse Wishlist items
    ↓
Move to Cart from wishlist
    ↓
Checkout
Flow 3: Artist Search & Filter
Homepage
    ↓
Click "Featured Artist: Sarah Chen"
    ↓
Artist Profile Page (shows all their assets)
    ↓
Browse artist's products
    ↓
Add products to cart
    ↓
Follow Artist (for notifications)
    ↓
Checkout
8. Mobile-First Responsive Design
Mobile Navigation (< 640px)
Header Structure

[☰ Menu] [🔍] [❤] [🛒]
    ↓
Search bar (collapsed, expands on tap)
Navigation drawer (slides from left)
Key Adaptations

Stack product grid to 2 columns at 640px (breakpoint)
1 column at < 480px
Sticky footer with cart button and total
Bottom sheet modals instead of centered modals
Touch targets: minimum 44px × 44px for all interactive elements
Tablet Design (640px - 1068px)
Layout Changes

2-3 column product grid
Side navigation panel (collapsible)
Larger touch targets (48px)
3-column layout for collections
Desktop Design (1068px+)
Full Layout

6-column product grid
Top navigation bar with full menu
Hero sections with atmospheric imagery
Sidebar filters on category pages
9. Accessibility & Inclusive Design
Color Contrast
All text meets WCAG AA standards (4.5:1 for body text)
Action Blue (#0066cc) on white: 8.6:1 contrast ratio
Alert Red (#ff3b30) on white: 5.2:1 contrast ratio
Typography Accessibility
Minimum font size: 12px for secondary text
Line-height minimum: 1.5 (18px for 12px text)
Negative letter-spacing limited to display sizes
No justified text (causes issues for dyslexia)
Interactive Elements
All buttons labeled with visible text (not icons alone)
Form inputs have associated labels
Error messages linked to input fields
Focus indicators visible (2px Action Blue outline)
Images & Media
All product images have alt text: "Modern Abstract Vector Pack - preview showing 12 vector illustrations"
Artist profile images: "Avatar for artist Sarah Chen"
Decorative imagery: alt="" with role="presentation"
Keyboard Navigation
Tab order follows visual flow (left-to-right, top-to-bottom)
Skip links on mobile to jump to main content
All interactive elements keyboard accessible
Modals trap focus appropriately
10. Design Token Summary & Implementation
CSS Custom Properties (Design Tokens)
/* Colors */
--color-action-blue: #0066cc;
--color-action-blue-hover: #0052a3;
--color-success-green: #34c759;
--color-alert-red: #ff3b30;
--color-background-light: #ffffff;
--color-background-dark: #f5f5f5;
--color-background-beige: #f9f6f2;
--color-text-primary: #1d1d1d;
--color-text-secondary: #666666;
--color-border-subtle: #e5e5e5;

/* Typography */
--font-family-system: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-size-display-large: 48px;
--font-size-display-base: 34px;
--font-size-headline: 24px;
--font-size-subheadline: 20px;
--font-size-body-large: 17px;
--font-size-body-base: 17px;
--font-size-caption: 13px;
--font-size-small: 12px;
--line-height-tight: 1.2;
--line-height-normal: 1.5;
--letter-spacing-tight: -0.37px;

/* Spacing */
--spacing-xxs: 4px;
--spacing-xs: 8px;
--spacing-sm: 12px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-2xl: 48px;
--spacing-section: 80px;

/* Borders & Shadows */
--border-radius-sm: 6px;
--border-radius-md: 12px;
--shadow-product: 0 3px 5px 30px rgba(0, 0, 0, 0.22);
--shadow-hover: 0 1px 3px rgba(0, 0, 0, 0.1);

/* Breakpoints */
--breakpoint-phone-small: 419px;
--breakpoint-phone: 640px;
--breakpoint-tablet-portrait: 734px;
--breakpoint-tablet-landscape: 833px;
--breakpoint-desktop-small: 1068px;
--breakpoint-desktop: 1440px;
11. Iteration & Future Enhancements
Phase 2 Features
Artist dashboard with sales analytics
Advanced filtering (file format, resolution, color mode)
Saved collections (user-curated bundles)
Social features (follow artists, share purchases)
Phase 3 Features
Subscription model (monthly asset downloads)
Community marketplace (peer-to-peer asset trading)
Design template builder (preview before purchase)
Integration with design tools (direct import)
12. Design Specification Checklist
[x] Color palette tailored to art commerce
[x] Typography hierarchy for product-focused content
[x] Responsive grid system (6 breakpoints)
[x] Component library (buttons, cards, forms, badges)
[x] Detailed user journey (8 phases)
[x] Mobile-first design approach
[x] Accessibility standards (WCAG AA)
[x] Design tokens & CSS variables
[x] Micro-interactions (scale 0.95 on click)
[x] Art-shop-specific adaptations
Document Version: 1.0
Last Updated: 2024
Based on: DESIGN.md (Apple Design System)
Status: Ready for implementation