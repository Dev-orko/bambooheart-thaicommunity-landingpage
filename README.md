# Thailand Community Platform

A modern, friendship-first landing page built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and React Icons.

## 🌟 Features

- **Immersive Hero Section** - Eye-catching design with animated CTAs
- **Trust Cards** - Building confidence with verified locals and safety features
- **Persona Preview** - Showcasing real community members
- **Events & Meetups** - Filterable grid of upcoming gatherings
- **Stories & Guides** - Community-driven content
- **Testimonials** - Social proof with carousel
- **Chat Launcher** - Sticky chat interface with unread notifications
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Powered by Framer Motion
- **Accessibility** - WCAG AA compliant design

## 🎨 Design System

### Color Palette
- **Coral Dawn** (#F47A60) - Primary CTAs and highlights
- **Chiang Mai Clay** (#C86B4A) - Supporting accents
- **Temple Ivory** (#F6F1E6) - Background
- **Jungle Sage** (#6FA18A) - Success states
- **Gulf Blue** (#236C7E) - Links and actions

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (UI and content)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
fl/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   └── components/
│       ├── UI/
│       │   ├── Button.tsx     # Reusable button component
│       │   ├── Card.tsx       # Card wrapper
│       │   └── Badge.tsx      # Status badges
│       ├── Navigation/
│       │   └── Navigation.tsx # Header with persona switcher
│       ├── Hero/
│       │   └── Hero.tsx       # Hero section
│       ├── TrustCards/
│       │   └── TrustCards.tsx # Trust indicators
│       ├── PersonaPreview/
│       │   └── PersonaPreview.tsx # Member cards
│       ├── StoriesGuides/
│       │   └── StoriesGuides.tsx  # Content section
│       ├── EventsMeetups/
│       │   └── EventsMeetups.tsx  # Events grid
│       ├── Testimonials/
│       │   └── Testimonials.tsx   # Testimonial carousel
│       ├── Footer/
│       │   └── Footer.tsx     # Footer with links
│       └── ChatLauncher/
│           └── ChatLauncher.tsx   # Chat interface
├── package.json
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── next.config.js             # Next.js configuration
```

## 🛠️ Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Images**: Next.js Image Optimization

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Components

### Navigation
Responsive navigation with persona switcher (Travellers, Locals, Digital Nomads, Retirees, Events)

### Hero Section
Full-screen hero with:
- Background image overlay
- Animated headline and CTAs
- Trust indicators
- Scroll prompt

### Trust Cards
Three cards highlighting:
- Verified Locals
- Safe & Respectful Community
- Real-time Support

### Persona Preview
Horizontal scrollable cards (mobile) and grid (desktop) showcasing community members with:
- Avatar and verification badge
- Location and languages
- Interests tags
- "Say Sawasdee" CTA

### Events & Meetups
Filterable event cards with:
- Date, time, location
- Attendee count
- Host information
- Join button

### Testimonials
Carousel with navigation arrows and dots indicator

### Chat Launcher
Sticky chat button with:
- Unread count badge
- Expandable chat panel
- Message previews

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is private and proprietary.

## 👥 Contributors

Built with ❤️ for the Thailand Community Platform

---

**Note**: This is the front-end landing page. Backend integration, authentication, and dynamic data fetching will be added in future phases.
