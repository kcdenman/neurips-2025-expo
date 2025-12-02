# NeurIPS 2025 Exhibitors Review App

A modern web application to browse and review all NeurIPS 2025 exhibitors with personal note-taking capabilities.

## Features

- 📋 **Complete Exhibitor List** - All 300+ exhibitors organized by tier (Diamond, Platinum, Gold, Silver Pavilion, Bronze, Book Publishers, Mexico Sponsor)
- 🔍 **Smart Search** - Search exhibitors by name or description
- 🏷️ **Tier Filtering** - Filter exhibitors by sponsorship tier
- 📝 **Personal Notes** - Add and save notes for each exhibitor
- 💾 **Local Storage** - Notes are automatically saved in your browser
- 🎨 **Modern UI** - Clean, responsive design built with Tailwind CSS
- ⚡ **Fast Performance** - Built with Next.js for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Navigate to the project directory:
```bash
cd neurips-exhibitors
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### One-Click Deploy

The easiest way to deploy this app is to use the Vercel platform:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/neurips-exhibitors)

### Manual Deployment

1. Install Vercel CLI (if not already installed):
```bash
npm install -g vercel
```

2. From the project directory, run:
```bash
vercel
```

3. Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No**
   - What's your project's name? **neurips-exhibitors** (or your choice)
   - In which directory is your code located? **./**
   - Want to modify settings? **No**

4. Your app will be deployed! Vercel will provide you with a URL like `https://neurips-exhibitors.vercel.app`

### Deploy from Git

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click **"Add New Project"**

4. Import your repository

5. Vercel will automatically detect Next.js and configure the build settings

6. Click **"Deploy"**

That's it! Your app will be live in minutes.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Storage:** Browser LocalStorage
- **Deployment:** Vercel

## Usage

### Browsing Exhibitors

- Scroll through exhibitors organized by tier
- Each card shows the company name and description
- Click "Read more" to expand longer descriptions

### Adding Notes

1. Click "Add note" on any exhibitor card
2. Type your notes in the text area
3. Notes are automatically saved as you type
4. Cards with notes are highlighted with a blue border and badge

### Searching

- Use the search bar to find exhibitors by name or description
- Search is real-time and case-insensitive

### Filtering

- Click tier badges to filter exhibitors by sponsorship level
- Multiple tiers can be selected
- Click "Clear all" to reset filters

## Data Source

Exhibitor information is sourced from the [official NeurIPS 2025 Sponsors page](https://neurips.cc/Conferences/2025/Sponsors).

## Privacy

All notes are stored locally in your browser using LocalStorage. No data is sent to any server, ensuring complete privacy of your notes.

## License

MIT

## Contributing

Feel free to submit issues or pull requests to improve this app!
