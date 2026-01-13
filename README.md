# SEO Article Generator

A standalone web application for generating SEO-optimized articles using AI. Create comprehensive content with proper meta descriptions, strategic keyword placement, and compelling titles.

## Features

- AI-powered article generation
- SEO-optimized content structure
- Meta description and title generation
- URL slug creation
- Strategy summary
- Markdown-formatted articles with proper heading hierarchy
- Clean, modern UI with responsive design

## Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd Excollo-Website-Next.js
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (optional):
   ```bash
   # Copy the example file
   cp env.example .env.local
   
   # Edit .env.local if you need to use a different webhook URL
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

- `NEXT_PUBLIC_WEBHOOK_URL`: The backend webhook URL for article generation (optional, defaults to production URL)

## Deployment on Vercel

### Quick Deploy

1. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository

2. **Configure Build Settings**
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Set Environment Variables** (Optional)
   - Add `NEXT_PUBLIC_WEBHOOK_URL` if using a custom webhook
   - Default production URL is already configured in the code

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Access your live site via the provided Vercel URL

### Custom Domain (Optional)

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Configure DNS records as instructed

## How It Works

1. User enters a topic or keywords
2. Form submits data to the configured webhook endpoint
3. Backend AI workflow generates SEO-optimized article
4. Results are displayed with:
   - Article title
   - URL slug
   - Meta description
   - Strategy summary
   - Full article content with proper formatting

## Backend

This tool connects to an N8N webhook for article generation:
- **Webhook ID**: `f0e8b760-7674-4021-9c53-e0c56acb5351`
- **Production URL**: `https://n8n-excollo.azurewebsites.net/webhook/f0e8b760-7674-4021-9c53-e0c56acb5351`

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: Material-UI (MUI) v7
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons
- **Fonts**: Inter (Google Fonts)

## Project Structure

```
├── app/
│   ├── layout.jsx       # Root layout with metadata
│   ├── page.jsx         # Main SEO Article Generator
│   └── globals.css      # Global styles
├── components/
│   └── ClientProviders.jsx
├── public/
├── package.json
├── next.config.mjs
└── README.md
```

## License

Proprietary - All rights reserved

## Support

For issues or questions, please contact the development team.
