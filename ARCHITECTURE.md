# 🗺️ Component Architecture Map

## Visual Component Hierarchy

```
App (page.tsx)
│
├─ Navigation (Fixed Header)
│  ├─ Logo
│  ├─ Persona Switcher
│  │  ├─ Travellers
│  │  ├─ Locals  
│  │  ├─ Digital Nomads
│  │  ├─ Retirees
│  │  └─ Friendship & Events
│  ├─ "Explore Stories" Button
│  ├─ "Join Free" Button (Primary)
│  └─ Mobile Menu Toggle
│
├─ Hero Section
│  ├─ Background Image with Overlay
│  ├─ Main Headline: "Find Your Thai Circle"
│  ├─ Supporting Copy
│  ├─ Primary CTA: "Start Free"
│  ├─ Secondary CTA: "Explore Stories"
│  ├─ Trust Indicators (3 items)
│  └─ Scroll Indicator
│
├─ Trust Cards Section
│  ├─ Section Header
│  └─ 3 Cards
│     ├─ Card 1: Verified Locals (Jungle Sage)
│     ├─ Card 2: Safe & Respectful (Coral Dawn)
│     └─ Card 3: Real-time Support (Gulf Blue)
│
├─ Persona Preview Section
│  ├─ Section Header
│  ├─ Persona Cards (4 items)
│  │  ├─ Card Component
│  │  │  ├─ Avatar Emoji
│  │  │  ├─ Verification Badge
│  │  │  ├─ Name & Age
│  │  │  ├─ Location (with icon)
│  │  │  ├─ Languages (with icon)
│  │  │  ├─ Bio Text
│  │  │  ├─ Interest Tags (3 max)
│  │  │  └─ "Say Sawasdee" Button
│  │  └─ (Repeats for each persona)
│  └─ "Explore More Profiles" CTA
│
├─ Stories & Guides Section
│  ├─ Section Header
│  ├─ Story Cards (2 items)
│  │  ├─ Card Component
│  │  │  ├─ Featured Image
│  │  │  ├─ Category Badge
│  │  │  ├─ Title
│  │  │  ├─ Excerpt
│  │  │  ├─ Read Time
│  │  │  └─ "Read More" Link
│  │  └─ (Repeats for each story)
│  └─ "Explore All Stories" CTA
│
├─ Events & Meetups Section
│  ├─ Section Header
│  ├─ Filter Pills (6 categories)
│  ├─ Event Cards (4 items)
│  │  ├─ Card Component
│  │  │  ├─ Category Badge
│  │  │  ├─ Attendee Count
│  │  │  ├─ Title
│  │  │  ├─ Description
│  │  │  ├─ Date/Time (with icon)
│  │  │  ├─ Location (with icon)
│  │  │  ├─ Host Avatar & Name
│  │  │  └─ "Join" Button
│  │  └─ (Repeats for each event)
│  └─ "View All Events" CTA
│
├─ Testimonials Section
│  ├─ Section Header
│  ├─ Testimonial Carousel
│  │  ├─ Testimonial Card
│  │  │  ├─ Avatar
│  │  │  ├─ Quote Mark
│  │  │  ├─ Testimonial Text
│  │  │  ├─ Name
│  │  │  ├─ Role
│  │  │  └─ Location
│  │  ├─ Previous Arrow Button
│  │  ├─ Next Arrow Button
│  │  └─ Dot Indicators (3)
│  └─ Trust Badges (4 items)
│     ├─ Stripe Secured
│     ├─ Verified
│     ├─ 5-Star Rated
│     └─ Privacy First
│
├─ Footer
│  ├─ Brand Column
│  │  ├─ Logo
│  │  ├─ Tagline
│  │  ├─ Description
│  │  └─ Newsletter Form
│  ├─ Community Links
│  ├─ Support Links
│  ├─ Legal Links
│  └─ Bottom Bar
│     ├─ Language Selector
│     ├─ Social Media Icons (4)
│     └─ Copyright
│
└─ Chat Launcher (Fixed Bottom-Right)
   ├─ Chat Button
   │  ├─ Chat Icon
   │  └─ Unread Badge (3)
   └─ Chat Panel (Expandable)
      ├─ Header
      │  ├─ Title
      │  ├─ Unread Count
      │  └─ Close Button
      ├─ Message Previews (4)
      │  └─ ChatItem Component
      │     ├─ Avatar
      │     ├─ Name
      │     ├─ Message Preview
      │     ├─ Time
      │     └─ Unread Indicator
      └─ "View All Messages" CTA
```

---

## Component Dependency Graph

```
Reusable Components (UI/)
├─ Button (used in 9 places)
├─ Card (used in 6 places)
└─ Badge (used in 3 places)

Page Components
├─ Navigation → Button
├─ Hero → Button
├─ TrustCards → Card
├─ PersonaPreview → Card, Badge, Button
├─ StoriesGuides → Card, Button
├─ EventsMeetups → Card, Badge, Button
├─ Testimonials → Card
├─ Footer → (standalone)
└─ ChatLauncher → (standalone)
```

---

## State Management Map

### Component-Level State

1. **Navigation**
   - `isMenuOpen: boolean` - Mobile menu visibility
   - `activePersona: string` - Selected persona filter

2. **Testimonials**
   - `activeIndex: number` - Current testimonial index

3. **EventsMeetups**
   - `activeFilter: string` - Selected event category

4. **Footer**
   - `selectedLanguage: string` - Language selector value

5. **ChatLauncher**
   - `isOpen: boolean` - Chat panel visibility
   - `unreadCount: number` - Message count badge

### No Global State
- All state is component-local
- No Redux/Context needed for landing page
- Can be added when integrating with backend

---

## Data Flow Diagram

```
Static Data (in components)
    │
    ├─ personas[] → PersonaPreview
    ├─ events[] → EventsMeetups
    ├─ stories[] → StoriesGuides
    ├─ testimonials[] → Testimonials
    └─ footerLinks{} → Footer

User Interactions
    │
    ├─ Navigation
    │   ├─ Persona Click → setActivePersona()
    │   └─ Menu Toggle → setIsMenuOpen()
    │
    ├─ Testimonials
    │   ├─ Arrow Click → next()/prev()
    │   └─ Dot Click → setActiveIndex()
    │
    ├─ EventsMeetups
    │   └─ Filter Click → setActiveFilter()
    │
    └─ ChatLauncher
        └─ Button Click → setIsOpen()

Future: API Integration
    │
    └─ Backend API
        ├─ GET /personas
        ├─ GET /events
        ├─ GET /stories
        ├─ GET /testimonials
        └─ GET /messages
```

---

## Animation Timeline

### Page Load Sequence (0-2 seconds)

```
0ms    → Navigation fades in from top
200ms  → Hero headline slides up + fades in
400ms  → Hero supporting text appears
500ms  → Hero description appears
700ms  → Hero CTAs appear
900ms  → Trust indicators fade in
1200ms → Scroll indicator starts animation

On Scroll (viewport triggers):
→ Trust Cards: Scale animation (staggered)
→ Persona Cards: Fade + slide up
→ Story Cards: Fade + slide up
→ Event Cards: Fade + slide up
→ Testimonial: Slide animation
→ Footer: Fade in
```

### Interaction Animations

```
Button Hover:
- Scale: 1 → 1.02
- Shadow: Subtle increase
- Duration: 150ms

Button Click:
- Scale: 1 → 0.98 → 1
- Duration: 150ms

Card Hover:
- Translate Y: 0 → -4px
- Shadow: card → card-hover
- Duration: 150ms

Carousel Navigation:
- Exit: opacity 1 → 0, translateX 0 → -50px
- Enter: opacity 0 → 1, translateX 50px → 0
- Duration: 300ms

Chat Panel:
- Open: opacity 0 → 1, scale 0.95 → 1
- Close: opacity 1 → 0, scale 1 → 0.95
- Duration: 200ms
```

---

## Responsive Behavior Map

### Mobile (< 768px)
```
Navigation:
- Logo: Full size
- Persona: Horizontal scroll pills
- CTAs: Hidden in collapsed menu
- Menu: Hamburger icon

Hero:
- Text: 3xl (48px)
- Buttons: Stacked vertically
- Padding: 20px

Persona Preview:
- Layout: Horizontal scroll
- Cards: 288px width
- Visible: 1.2 cards

Events:
- Grid: 1 column
- Cards: Full width

Footer:
- Grid: 1 column
- Links: Stacked
```

### Tablet (768px - 1024px)
```
Navigation:
- Full persona bar visible
- CTAs: Visible

Hero:
- Text: 5xl (48px)
- Buttons: Horizontal

Persona Preview:
- Grid: 2 columns
- Cards: Equal width

Events:
- Grid: 2 columns

Footer:
- Grid: 2 columns
```

### Desktop (> 1024px)
```
Navigation:
- Full layout with spacing
- Persona: Full switcher

Hero:
- Text: 8xl (96px)
- Max width: 1280px

Persona Preview:
- Grid: 4 columns

Events:
- Grid: 2 columns (optimal readability)

Footer:
- Grid: 5 columns
- Brand: 2 columns
- Links: 1 column each
```

---

## Color Usage Map

### Coral Dawn (#F47A60)
- Primary buttons
- Hero CTAs
- Chat launcher button
- Icon accents
- Unread indicators
- Testimonial quote marks

### Chiang Mai Clay (#C86B4A)
- Button hover states
- Icon variants
- Supporting accents

### Temple Ivory (#F6F1E6)
- Page backgrounds
- Card borders
- Dividers
- Input backgrounds
- Interest tags

### Jungle Sage (#6FA18A)
- Success indicators
- Verification badges
- Trust icons
- Positive states

### Gulf Blue (#236C7E)
- Navigation elements
- Links
- Avatar borders
- Chat actions
- Headings
- Footer background
- Active states

---

## Icon Usage Map

### React Icons (Hi - Heroicons)
- HiMenu - Mobile menu open
- HiX - Close buttons
- HiShieldCheck - Verified badge
- HiUserGroup - Community icon
- HiChatAlt2 - Chat icon
- HiLocationMarker - Location pins
- HiGlobeAlt - Languages
- HiCalendar - Event dates
- HiUsers - Attendee counts
- HiChevronLeft/Right - Carousel navigation

### React Icons (Fa - Font Awesome)
- FaFacebook - Social link
- FaTwitter - Social link
- FaInstagram - Social link
- FaLinkedin - Social link

### Emoji Icons (Unicode)
- 🇹🇭 - Thai flag (logo)
- ✈️ - Travellers
- 🏠 - Locals
- 💻 - Digital Nomads
- 🌴 - Retirees
- 🎉 - Events
- ✓ - Verified
- 🔒 - Secure
- 💬 - Chat

---

## Performance Budget

### Lighthouse Targets
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

### Metrics
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Total Bundle Size: < 200KB
- Image Size: < 1MB total

---

## Accessibility Features

### ARIA Labels
- All buttons have aria-label
- Navigation has role="navigation"
- Sections have appropriate landmarks
- Images have alt text
- Form inputs have labels

### Keyboard Navigation
- Tab order follows visual order
- Focus indicators on all interactive elements
- Escape key closes modals
- Arrow keys navigate carousels

### Screen Reader Support
- Semantic HTML throughout
- Proper heading hierarchy (h1 → h6)
- Skip navigation links (can be added)
- Form validation messages

---

**Last Updated**: October 31, 2025  
**Maintained by**: Thailand Community Platform Team
