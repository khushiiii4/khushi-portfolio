# 🚀 Khushi Singh - Portfolio Website

A modern, tech-advanced developer portfolio built with cutting-edge technologies and stunning animations.

![Portfolio Preview](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.2-ff69b4?style=for-the-badge&logo=framer)

## ✨ Features

### 🎨 Design & UI
- **Modern Dark Theme** with glassmorphism effects
- **Futuristic Design** with glowing borders and gradient accents
- **Fully Responsive** - Mobile-first design that looks great on all devices
- **Smooth Animations** powered by Framer Motion
- **Interactive Elements** with hover, tap, and focus effects

### 🎯 Sections
1. **Hero/Landing** - Eye-catching introduction with floating tech icons
2. **About** - Professional background and education timeline
3. **Skills** - Categorized technical skills with proficiency levels
4. **Projects** - Detailed project showcases with expandable details
5. **Experience** - Professional work history with achievements
6. **Achievements** - Awards and recognitions
7. **Coding Profiles** - HackerRank and LeetCode profiles
8. **Contact** - Multi-channel contact options with integrated form

### 🎭 Animations
- **Page Load** - Staggered fade-in animations
- **Scroll Animations** - Sections animate as you scroll
- **Hover Effects** - Interactive card tilts, glows, and scales
- **Background** - Animated gradient blobs and grid patterns
- **Smooth Transitions** - Seamless navigation between sections

## 🛠️ Tech Stack

- **Framework:** Next.js 14.2 (App Router)
- **Language:** TypeScript 5.4
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion 11.2
- **Icons:** Lucide React
- **Deployment:** Vercel-ready

## 📦 Installation

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn

### Steps

1. **Clone the repository** (if using git)
```bash
git clone <your-repo-url>
cd khushi-portfolio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy!

### Manual Deployment

```bash
# Build the production version
npm run build

# Start the production server
npm start
```

## 📝 Customization Guide

### 1. Update Resume Link
**File:** `components/sections/Hero.tsx`

```typescript
// Line ~95 - Replace the '#' with your resume URL
onClick={() => {
  window.open('YOUR_RESUME_LINK_HERE', '_blank');
}}
```

### 2. Add More Projects
**File:** `components/sections/Projects.tsx`

Add new project objects to the `projects` array:
```typescript
const projects = [
  // ... existing projects
  {
    title: 'Your Project Name',
    subtitle: 'Project Type',
    description: 'Project description...',
    role: 'Your role',
    tech: [
      { name: 'Technology', category: 'frontend' },
      // ... more tech
    ],
    features: [
      'Feature 1',
      'Feature 2',
    ],
    gradient: 'from-blue-500 to-purple-500',
  },
];
```

### 3. Update Coding Profile Stats
**File:** `components/sections/CodingProfiles.tsx`

Replace `'View Profile'` placeholders with actual stats:
```typescript
stats: [
  { label: 'Problems Solved', value: '150+' },
  { label: 'Badges Earned', value: '10' },
],
```

### 4. Connect Contact Form
**File:** `components/sections/Contact.tsx`

The contact form is integrated with **EmailJS**. See [SETUP.md](./SETUP.md) for detailed setup instructions.

**Quick Setup:**
1. Create account at [emailjs.com](https://www.emailjs.com/)
2. Set up email service and template
3. Update credentials in `components/sections/Contact.tsx`:
```typescript
service_id: 'your_service_id',
template_id: 'your_template_id',
user_id: 'your_public_key',
```

### 5. Update Personal Information
All personal information is in the respective section components:
- Contact info: `components/sections/Contact.tsx`
- About info: `components/sections/About.tsx`
- Social links: `components/sections/Contact.tsx`

## 🎨 Color Customization

**File:** `tailwind.config.ts`

Modify the color palette:
```typescript
colors: {
  primary: {
    400: '#38bdf8', // Change these values
    500: '#0ea5e9',
    600: '#0284c7',
  },
  accent: {
    purple: '#a78bfa',
    pink: '#f472b6',
    cyan: '#22d3ee',
  },
},
```

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

All components are mobile-first and fully responsive.

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📂 Project Structure

```
khushi-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Achievements.tsx
│   │   ├── CodingProfiles.tsx
│   │   └── Contact.tsx
│   ├── AnimatedBackground.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Navbar.tsx
│   ├── ScrollToTop.tsx
│   └── SectionWrapper.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

## 🎯 Performance Optimizations

- **Code Splitting** - Automatic with Next.js App Router
- **Image Optimization** - Use Next.js `<Image>` component for images
- **Lazy Loading** - Framer Motion animations only trigger in viewport
- **Font Optimization** - Using Next.js Font optimization with Inter

## 🐛 Troubleshooting

### Animations not working?
Make sure Framer Motion is installed:
```bash
npm install framer-motion
```

### Styling issues?
Clear the build cache:
```bash
rm -rf .next
npm run dev
```

### TypeScript errors?
Ensure all dependencies are installed:
```bash
npm install
```

## 📄 License

This project is open source and available for personal use.

## 💬 Support

For issues or questions:
- Email: khushiiisingh0412@gmail.com
- LinkedIn: [Khushi Singh](https://www.linkedin.com/in/khushi-singh-928a5a324/)
- GitHub: [@khushiiii4](https://github.com/khushiiii4)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide](https://lucide.dev/)

---

**Made with ❤️ by Khushi Singh**
