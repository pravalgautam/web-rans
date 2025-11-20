# Quick Start: Deploy to Vercel (5 Minutes)

## Fastest Way to Deploy Your Blog Backend for FREE

### Step 1: Push to GitHub (2 minutes)

```bash
# If you haven't already
git init
git add .
git commit -m "Ready for Vercel deployment"
git branch -M main

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Deploy to Vercel (3 minutes)

1. **Go to**: https://vercel.com/signup
2. **Sign up** with GitHub (one click)
3. **Click**: "Add New..." → "Project"
4. **Select** your repository
5. **Click**: "Deploy" (Vercel auto-detects Vite settings)
6. **Wait** 2-3 minutes
7. **Done!** Your site is live at: `https://your-project.vercel.app`

### Step 3: Test Your API

Visit: `https://your-project.vercel.app/api/blog`

You should see JSON with blog posts!

### Step 4: Update Frontend (Optional)

If you want to use the deployed API in development, update `src/components/Blog.jsx`:

```javascript
// Change this line:
const apiUrl = import.meta.env.PROD 
  ? '/api/blog' 
  : 'https://your-project.vercel.app/api/blog'; // Use your actual URL
```

## That's It! 🎉

Your blog backend is now:
- ✅ Live on the internet
- ✅ Free forever (within generous limits)
- ✅ Automatically deployed on every git push
- ✅ Has HTTPS/SSL automatically
- ✅ Fast global CDN

## Next Steps (Optional)

1. **Add a custom domain** (free): Settings → Domains
2. **Set up database** (free): Storage → Create Database → Postgres
3. **Add more blog posts**: Update `api/blog.js` or use a database

## Need Help?

- Full guide: See `VERCEL_DEPLOYMENT.md`
- Vercel docs: https://vercel.com/docs
- Your API is at: `/api/blog` (works automatically!)

