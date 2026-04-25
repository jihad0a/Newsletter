# StyTab - Architectural Streetwear

StyTab is a premium e-commerce platform built with a high-fashion editorial aesthetic. It focuses on geometric silhouettes, heavyweight fabrics, and minimalist luxury.

## Features
- **Dynamic Product Archive**: Powered by Supabase for real-time inventory management.
- **Drop-Oriented UI**: Modern, responsive design using React 19, Tailwind CSS 4, and Framer Motion.
- **Secure Ordering**: Automated order processing and secure backend integration.
- **Email Notifications**: Real-time order confirmations and contact alerts via Resend.
- **Infinite Discovery**: Category filtering and search functionality for a seamless experience.

## Technology Stack
- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS 4, Lucide (Icons), Framer Motion.
- **Backend**: Supabase (Database & Auth), Node.js (Express Proxy).
- **Email**: Resend API.
- **Infrastructure**: Row Level Security (RLS) on PostgreSQL.

## Getting Started

### 1. Environment Configuration
Create a `.env` file in the root with your credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
OWNER_EMAIL=your_email@stytab.com
```

### 2. Database Setup
Run the contents of [supabase-schema.sql](./supabase-schema.sql) in your Supabase SQL Editor to initialize the tables and RLS policies.

### 3. Installation
```powershell
npm install
```

### 4. Development
To run both the frontend and the email proxy server concurrently:
```powershell
npm run dev:all
```
- Frontend: `http://localhost:3000`
- API Proxy: `http://localhost:4000`

To run the frontend + Vercel Serverless Functions locally (recommended after migrating off Express):
```powershell
$env:API_PROXY_TARGET="http://localhost:4000"
npm run dev:vercel
```
- Frontend: `http://localhost:3000`
- Serverless API (Vercel CLI): `http://localhost:4000`

## Project Structure
- `/src/pages`: Individual page components (Home, Products, Checkout, etc.)
- `/src/hooks`: Custom Supabase data hooks.
- `/src/context`: Global cart and theme state.
- `/server.js`: Express server for Resend API and secure backend calls.
- `supabase-schema.sql`: PostgreSQL schema definitions.

## Design Philosophy
StyTab follows an "Architectural Noir" aesthetic. We use high-contrast blacks (Surface: #0A0A0A) and bold primary accents (#F59E0B) to create a cinematic shopping environment. All transitions are engineered using Framer Motion for a fluid, premium feel.
