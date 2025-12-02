# Quick Deploy Guide

## Option 1: Deploy to Vercel (Recommended - Takes 2 minutes)

1. **Push to GitHub** (if not already):
   ```bash
   cd /Users/kevindenman/Documents/projects/neurips/neurips-exhibitors
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create neurips-exhibitors --public --source=. --push
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Click "Deploy" (Vercel auto-detects Next.js settings)
   - Done! Your app will be live at `https://your-project.vercel.app`

## Option 2: Deploy via Vercel CLI

```bash
cd /Users/kevindenman/Documents/projects/neurips/neurips-exhibitors

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and you're done!
```

## Local Development

To run locally on your machine:

```bash
cd /Users/kevindenman/Documents/projects/neurips/neurips-exhibitors
npm run dev
```

Then open http://localhost:3000

## What You Get

✅ All 300+ NeurIPS 2025 exhibitors organized by tier
✅ Search functionality
✅ Tier filtering
✅ Personal note-taking with local storage
✅ Modern, responsive UI
✅ Fast, optimized performance
✅ Ready for production deployment

## Project Structure

```
neurips-exhibitors/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main page component
│   └── globals.css          # Global styles
├── components/
│   ├── ExhibitorCard.tsx    # Individual exhibitor card with notes
│   ├── SearchBar.tsx        # Search functionality
│   └── TierFilter.tsx       # Tier filtering
├── data/
│   └── exhibitors.json      # All exhibitor data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Features

- **Search**: Real-time search across all exhibitor names and descriptions
- **Filter**: Filter by sponsorship tier (Diamond, Platinum, Gold, etc.)
- **Notes**: Add personal notes to any exhibitor - saved in browser
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Fast**: Static generation for instant page loads

