# Blog Section Setup Guide

This guide explains how to set up the blog section with Vercel backend integration.

## Overview

The blog section fetches posts from a Vercel API endpoint (`/api/blog`) and displays them in a responsive grid layout. Each post includes:
- Image
- Heading/Title
- Content preview
- Date and author
- Read more link

## Setup Instructions

### 1. Vercel API Route

The API route file is located at `api/blog.js`. This file handles fetching blog posts.

**For Vercel deployment:**
- The API route will be automatically available at: `https://your-app.vercel.app/api/blog`
- In development with Vite, you may need to configure a proxy (see below)

### 2. Data Source Options

You can configure the API route to fetch from different sources:

#### Option A: Static Data (Current Setup)
The API route currently returns static sample data. This works for development and testing.

#### Option B: Vercel Postgres
```javascript
// Install: npm install @vercel/postgres
const { sql } = await import('@vercel/postgres');
const { rows } = await sql`SELECT * FROM blog_posts ORDER BY date DESC LIMIT 10`;
```

#### Option C: Vercel KV (Redis)
```javascript
// Install: npm install @vercel/kv
const { kv } = await import('@vercel/kv');
const posts = await kv.get('blog_posts');
```

#### Option D: Headless CMS
Connect to services like:
- Sanity
- Contentful
- Strapi
- Ghost

### 3. Development Setup

For local development with Vite, add a proxy in `vite.config.js`:

```javascript
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Your Vercel dev server
        changeOrigin: true,
      }
    }
  }
}
```

Or update the fetch URL in `Blog.jsx` to point to your Vercel deployment URL.

### 4. Blog Post Data Structure

Each blog post should have the following structure:

```javascript
{
  id: 1,                    // Unique identifier
  title: 'Post Title',      // Post heading
  content: 'Post content...', // Post content/preview
  image: 'https://...',     // Image URL
  date: '2024-01-15',       // Publication date
  author: 'Author Name',    // Author name
  slug: 'post-slug'         // URL slug (optional)
}
```

### 5. Image Storage

For images, you can use:
- **Vercel Blob Storage**: For storing images directly on Vercel
- **External URLs**: Unsplash, Cloudinary, or any image hosting service
- **CDN**: For optimized image delivery

### 6. Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy - the API route will be automatically available
4. Update the fetch URL in `Blog.jsx` if needed

## Customization

### Styling
The blog section uses Tailwind CSS and matches the site's design system. You can customize:
- Colors in `Blog.jsx`
- Layout (grid columns)
- Card design
- Animations

### Features
- Responsive grid layout
- Hover effects
- Scroll animations
- Loading states
- Error handling
- Fallback sample data

## Troubleshooting

**Issue: API not found in development**
- Solution: Use the full Vercel deployment URL or set up a proxy

**Issue: Images not loading**
- Solution: Check image URLs and CORS settings

**Issue: Posts not displaying**
- Solution: Check browser console for errors and verify API response format

## Next Steps

1. Set up your preferred data source (Postgres, KV, or CMS)
2. Update the API route to fetch from your data source
3. Add more blog posts
4. Customize the design as needed
5. Add individual blog post pages if needed

