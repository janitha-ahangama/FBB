# Streetwear Brand "Coming Soon" Landing Page

A high-impact, modern "Coming Soon" landing page built for a hype streetwear brand drop.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Email Delivery**: Nodemailer

## Setup Instructions

1. **Install Dependencies**
   Make sure you have Node installed, then run:
   ```bash
   npm install
   ```
   *(Note: if you encounter issues with `npm install`, you can delete `package-lock.json` and `node_modules` and try `npm install --legacy-peer-deps`)*

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory by copying the example:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your SMTP credentials (e.g., Gmail App Password, Resend, Sendgrid, etc.) inside `.env.local` to enable the "Notify Me" form to send emails to you.

3. **Add Your Brand Assets**
   Replace the placeholder `/public/avatar.png` and `/public/logo.png` with your actual high-resolution brand images.

4. **Run Locally**
   Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization
- **Theme Colors**: The neon theme colors (`--color-lime-neon`, `--color-purple-vibrant`, `--color-cyan-neon`) can be modified in `src/app/globals.css`.
