// Vercel Serverless Function: /api/blog
// This file should be placed in the 'api' folder at the root of your project
// For Vercel deployment, this will be accessible at: https://your-app.vercel.app/api/blog

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    // Example: Fetch from Vercel Postgres, KV, or external API
    // You can also fetch from a headless CMS like Sanity, Contentful, etc.
    
    // Option 1: Static data (for development)
    const posts = [
      {
        id: 1,
        title: 'The Future of 5G Network Infrastructure',
        content: 'Explore how 5G technology is revolutionizing connectivity and what it means for businesses looking to future-proof their network infrastructure. Learn about the latest advancements and deployment strategies.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
        date: '2024-01-15',
        author: 'RANSOL Team',
        slug: 'future-of-5g-network-infrastructure'
      },
      {
        id: 2,
        title: 'Best Practices for Enterprise WiFi Deployment',
        content: 'Learn the key strategies for deploying robust WiFi networks in large-scale enterprise environments, ensuring reliability and performance across all areas of your organization.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&q=80',
        date: '2024-01-10',
        author: 'RANSOL Team',
        slug: 'enterprise-wifi-deployment-best-practices'
      },
      {
        id: 3,
        title: 'Public Safety DAS: Ensuring Critical Communications',
        content: 'Understanding the importance of Distributed Antenna Systems for public safety and emergency response communications. Discover how DAS solutions keep first responders connected.',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop&q=80',
        date: '2024-01-05',
        author: 'RANSOL Team',
        slug: 'public-safety-das-critical-communications'
      }
    ];

    // Option 2: Fetch from Vercel Postgres
    // const { sql } = await import('@vercel/postgres');
    // const { rows } = await sql`SELECT * FROM blog_posts ORDER BY date DESC LIMIT 10`;
    // const posts = rows;

    // Option 3: Fetch from Vercel KV
    // const { kv } = await import('@vercel/kv');
    // const posts = await kv.get('blog_posts');

    // Option 4: Fetch from external API or CMS
    // const response = await fetch('https://your-cms.com/api/posts');
    // const data = await response.json();
    // const posts = data.posts;

    return res.status(200).json({ posts });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
}

