# Ketaki Bharati - Portfolio Website

A production-quality, fully responsive portfolio website built with React, Vite, TypeScript, and Tailwind CSS. Showcasing backend engineering expertise in FinTech systems with interactive components, smooth animations, and optimized performance.

![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-646cff)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)

## Features

- **High Performance**: Built with Vite for lightning-fast development and optimized production builds
- **Fully Responsive**: Mobile-first design that works perfectly on all devices
- **Dark Mode**: System preference detection with smooth theme transitions
- **Smooth Animations**: Framer Motion animations for engaging interactions
- **Accessible**: WCAG AA compliant with keyboard navigation and semantic HTML
- **SEO Optimized**: JSON-LD schema, Open Graph tags, sitemap, and robots.txt
- **Static Site**: Perfect for GitHub Pages deployment with HashRouter
- **Contact Form**: Integrated email client for direct communication
- **Project Showcase**: Project cards with modal details and iFrame embedding

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Local Development

1. **Clone and setup**
```bash
git clone https://github.com/ketakibharati8/ketakibharati8.github.io.git
cd ketakibharati8.github.io
npm install
```

2. **Start development server**
```bash
npm run dev
```
The site will open at `http://localhost:3000`

3. **Build for production**
```bash
npm run build
```

4. **Preview production build**
```bash
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.tsx      # Navigation bar with dark mode toggle
│   │   ├── Footer.tsx      # Footer with social links
│   │   └── Animations.tsx  # Framer Motion animation wrappers
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Hero/landing page
│   │   ├── About.tsx       # About, experience, skills, education
│   │   ├── Projects.tsx    # Project showcase with modal
│   │   └── Contact.tsx     # Contact form and methods
│   ├── data/
│   │   └── portfolio.ts    # Content data (experience, skills, projects)
│   ├── hooks/
│   │   └── index.ts        # Custom React hooks
│   ├── utils/
│   │   └── helpers.ts      # Utility functions
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/
│   ├── robots.txt          # SEO robots file
│   ├── sitemap.xml         # SEO sitemap
│   └── resume.pdf          # Downloadable resume
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions deployment workflow
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── README.md               # This file
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready static files |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |
| `npm run test` | Run Jest unit tests |

## Deployment

### GitHub Pages Setup

1. **Update GitHub repository settings**:
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Choose `gh-pages` branch
   - Set root as deploy folder

2. Ensure `main` branch push triggers deployment via GitHub Actions workflow.

3. Visit `https://ketakibharati.github.io` after successful workflow run.

## Author

**Ketaki Bharati**
- Software Development Engineer - 1
- [GitHub](https://github.com/ketakibharati8)
- [LinkedIn](https://linkedin.com/in/ketakibharati)
- [Email](mailto:work.ketakibharati@gmail.com)
