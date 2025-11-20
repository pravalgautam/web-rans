# Free Vercel Deployment Guide

This guide will walk you through deploying your blog backend to Vercel's free tier.

## Prerequisites

- A GitHub account (free)
- A Vercel account (free)
- Your code pushed to a GitHub repository

## Step 1: Prepare Your Project

### 1.1 Update package.json

Make sure your `package.json` has the correct scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 1.2 Create vercel.json (Optional but Recommended)

Create a `vercel.json` file in your project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    }
  ]
}
```

## Step 2: Push to GitHub

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Create a new repository (public or private, both work on free tier)

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Easiest)

1. **Sign up for Vercel** (Free):
   - Go to https://vercel.com/signup
   - Sign up with your GitHub account (recommended)

2. **Import your project**:
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Vercel will auto-detect Vite settings

3. **Configure build settings**:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Your site will be live at: `https://your-project.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Confirm settings
   - Deploy!

## Step 4: Verify API Route

After deployment, test your API:

1. Visit: `https://your-project.vercel.app/api/blog`
2. You should see JSON response with blog posts

## Step 5: Update Frontend to Use Deployed API

Update `src/components/Blog.jsx` to use your deployed URL:

```javascript
const apiUrl = import.meta.env.PROD 
  ? 'https://your-project.vercel.app/api/blog'
  : 'https://your-project.vercel.app/api/blog'; // Use deployed URL for both
```

Or better, use environment variables:

1. **In Vercel Dashboard**:
   - Go to your project → Settings → Environment Variables
   - Add: `VITE_API_URL` = `https://your-project.vercel.app/api/blog`

2. **Update Blog.jsx**:
```javascript
const apiUrl = import.meta.env.VITE_API_URL || '/api/blog';
```

## Free Tier Limits & Features

### What's Included (Free Forever):
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Serverless functions (API routes)
- ✅ Automatic HTTPS
- ✅ Custom domains (1 free)
- ✅ Preview deployments for every push
- ✅ Team collaboration

### API Routes:
- ✅ 100GB-Hours execution time/month
- ✅ 1 million invocations/month
- ✅ 10 seconds max execution time per request

### Storage Options (Free Tier):

#### Option 1: Vercel Postgres (Free Tier)
- 256 MB storage
- 60 hours compute time/month
- Perfect for blog posts

**Setup:**
1. In Vercel Dashboard → Storage → Create Database
2. Select "Postgres"
3. Create database
4. Get connection string
5. Install: `npm install @vercel/postgres`
6. Update `api/blog.js`:

```javascript
import { sql } from '@vercel/postgres';

export default async function handler(req, res) {
  const { rows } = await sql`
    SELECT * FROM blog_posts 
    ORDER BY date DESC 
    LIMIT 10
  `;
  return res.status(200).json({ posts: rows });
}
```

#### Option 2: Vercel KV (Redis) - Free Tier
- 256 MB storage
- 30 million commands/month
- Good for caching

**Setup:**
1. In Vercel Dashboard → Storage → Create Database
2. Select "KV"
3. Install: `npm install @vercel/kv`
4. Update `api/blog.js`:

```javascript
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  const posts = await kv.get('blog_posts');
  return res.status(200).json({ posts });
}
```

#### Option 3: Vercel Blob Storage - Free Tier
- 1 GB storage
- 100 GB bandwidth/month
- Perfect for blog images

**Setup:**
1. In Vercel Dashboard → Storage → Create Database
2. Select "Blob"
3. Install: `npm install @vercel/blob`
4. Upload images:

```javascript
import { put } from '@vercel/blob';

const blob = await put('image.jpg', file, {
  access: 'public',
});
```

## Step 6: Set Up Database (Optional but Recommended)

### Create Blog Posts Table (Postgres):

1. **In Vercel Dashboard**:
   - Go to Storage → Your Postgres Database → Query
   - Run this SQL:

```sql
CREATE TABLE blog_posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image VARCHAR(500),
  date DATE DEFAULT CURRENT_DATE,
  author VARCHAR(100),
  slug VARCHAR(255) UNIQUE
);

-- Insert sample data
INSERT INTO blog_posts (title, content, image, date, author, slug) VALUES
('The Future of 5G Network Infrastructure', 
 'Explore how 5G technology is revolutionizing connectivity...',
 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
 '2024-01-15',
 'RANSOL Team',
 'future-of-5g-network-infrastructure');
```

2. **Update API route** to use Postgres (see Option 1 above)

## Step 7: Environment Variables

Set up environment variables in Vercel:

1. Go to Project → Settings → Environment Variables
2. Add variables:
   - `POSTGRES_URL` (auto-added when you create Postgres)
   - `KV_URL` (auto-added when you create KV)
   - `BLOB_READ_WRITE_TOKEN` (auto-added when you create Blob)

## Step 8: Custom Domain (Free)

1. In Vercel Dashboard → Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions
4. Free SSL certificate is automatically provisioned

## Troubleshooting

### API Route Not Working?
- Check that `api/blog.js` is in the root `api/` folder
- Verify the route is accessible at `/api/blog`
- Check Vercel function logs in Dashboard → Deployments → Functions

### Build Failing?
- Check build logs in Vercel Dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (Vercel auto-detects)

### Images Not Loading?
- Use absolute URLs (https://)
- Check CORS settings
- Use Vercel Blob Storage for reliable image hosting

## Cost Breakdown

**Everything above is FREE:**
- ✅ Hosting: Free
- ✅ API Routes: Free (within limits)
- ✅ Postgres: Free (256 MB)
- ✅ KV: Free (256 MB)
- ✅ Blob Storage: Free (1 GB)
- ✅ Bandwidth: Free (100 GB/month)
- ✅ SSL: Free

**You only pay if you exceed free tier limits** (very generous for most projects)

## Quick Start Checklist

- [ ] Push code to GitHub
- [ ] Sign up for Vercel (free)
- [ ] Import GitHub repository
- [ ] Deploy project
- [ ] Test API route: `/api/blog`
- [ ] (Optional) Set up Postgres database
- [ ] (Optional) Add environment variables
- [ ] Update frontend to use deployed API URL
- [ ] Test blog section on live site

## Support

- Vercel Docs: https://vercel.com/docs
- Vercel Community: https://github.com/vercel/vercel/discussions
- Free tier info: https://vercel.com/pricing

Your blog backend is now live on Vercel for FREE! 🎉

