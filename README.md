# Jason Victor Music Portfolio Site

A professional, mobile-first portfolio and course website for Jason Victor, a keyboard tutor and musician. Built with Next.js 15, React, TypeScript, and Tailwind CSS.

## 🎵 Project Overview

This is a two-phase project designed to scale from a static portfolio site to a full-featured course platform site:

- **Phase 1 (MVP)**: Portfolio website with course previews and waitlist functionality
- **Phase 2**: Full course platform with authentication, payments, and protected content

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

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
music-portfolio-site/
├── app/                          # Next.js App Router
│   ├── about-jason-victor/       # About page
│   ├── api/                      # API routes
│   │   ├── contact/              # Contact form API
│   │   └── waitlist/             # Waitlist API
│   ├── contact/                  # Contact page
│   ├── courses/                  # Courses page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/                   # Reusable components
│   ├── Footer.tsx
│   └── Navigation.tsx
├── lib/                          # Utilities
│   └── utils.ts                  # Helper functions
├── public/                       # Static assets
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

## 🎨 Design Philosophy

- **Professional & Artistic**: Modern, clean, minimalistic design
- **Mobile-First**: Responsive across all devices
- **Artist-Centric**: Showcases Jason Victor's musical identity
- **Performance**: Optimized for speed and SEO

## 📄 Available Pages

- **Home** (`/`): Hero section, featured reels, why learn with me, CTA
- **About** (`/about-jason-victor`): Artist story, achievements, teaching philosophy
- **Courses** (`/courses`): Course previews with waitlist functionality
- **Contact** (`/contact`): Contact form with API integration

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

### Phase 1 Backend
- **API**: Next.js API Routes
- **Deployment**: Vercel (Free Tier)

### Phase 2 Backend (Future)
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Payments**: Stripe / Razorpay
- **Video Hosting**: Vimeo / Unlisted YouTube

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📊 Performance Goals

- Lighthouse Score: ≥90 (mobile)
- First Contentful Paint: <2s
- Time to Interactive: <3s

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with default settings

The site will be automatically deployed on every push to the main branch.

## 🔮 Phase 2 Features (Roadmap)

- [ ] User authentication (Supabase Auth)
- [ ] Course enrollment system
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Protected lesson pages
- [ ] Student dashboard
- [ ] Progress tracking
- [ ] Video hosting integration
- [ ] Email notifications

## 📝 Content Management

Phase 1 uses:
- Static content in React components
- Future: Markdown/JSON for blog posts and lesson previews

Phase 2 will use:
- Supabase for dynamic content
- Admin dashboard for content management

## 🎯 SEO & Meta Tags

All pages include:
- Proper meta descriptions
- OpenGraph tags
- Semantic HTML
- Optimized images (Next.js Image component)

## 📧 Contact Form Integration

The contact form uses Next.js API routes. In production, integrate with:
- Email service (SendGrid, Resend, etc.)
- CRM system
- Database for lead tracking

## 🤝 Contributing

This is a personal project for Jason Victor Music. For inquiries, please use the contact form on the website.

## 📄 License

Copyright © 2025 Jason Victor Music. All rights reserved.

## 🎵 About Jason Victor

Jason Victor is a professional keyboard instructor and musician, offering online lessons and private tutoring for students from beginner to intermediate levels.

**Connect:**
- Instagram: [@jasonvictor.music](https://instagram.com/jasonvictor.music)
- YouTube: [@JasonVictorD](https://www.youtube.com/@JasonVictorD)
- Email: hello@jasonvictormusic.com

---

Built with ♪ by Jason Victor Music
