import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch blog posts from Vercel backend API
    // Replace this URL with your actual Vercel API endpoint
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // For production: Use '/api/blog' (works on Vercel)
        // For development: Use your Vercel deployment URL or a mock server
        // Example: 'https://your-app.vercel.app/api/blog'
        const apiUrl = import.meta.env.PROD 
          ? '/api/blog' 
          : import.meta.env.VITE_API_URL || '/api/blog';
        
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
          throw new Error('Failed to fetch blog posts');
        }
        
        const data = await response.json();
        setPosts(data.posts || data || []);
      } catch (err) {
        console.error('Error fetching blog posts:', err);
        setError(err.message);
        // Fallback to sample data for development
        setPosts([
          {
            id: 1,
            title: 'The Future of 5G Network Infrastructure',
            content: 'Explore how 5G technology is revolutionizing connectivity and what it means for businesses looking to future-proof their network infrastructure.',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
            date: '2024-01-15',
            author: 'RANSOL Team'
          },
          {
            id: 2,
            title: 'Best Practices for Enterprise WiFi Deployment',
            content: 'Learn the key strategies for deploying robust WiFi networks in large-scale enterprise environments, ensuring reliability and performance.',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&q=80',
            date: '2024-01-10',
            author: 'RANSOL Team'
          },
          {
            id: 3,
            title: 'Public Safety DAS: Ensuring Critical Communications',
            content: 'Understanding the importance of Distributed Antenna Systems for public safety and emergency response communications.',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop&q=80',
            date: '2024-01-05',
            author: 'RANSOL Team'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section id="blog" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-charcoal-50 via-blue-50/30 to-charcoal-50 overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-300/30 to-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1]
          }}
          style={{ willChange: "transform" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
            delay: 2
          }}
          style={{ willChange: "transform" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal-900 mb-4">
            Latest Insights & Updates
          </h2>
          <p className="text-lg sm:text-xl text-charcoal-700 max-w-3xl mx-auto leading-relaxed">
            Stay informed with the latest trends, insights, and best practices in network infrastructure and connectivity solutions.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-charcoal-600">Loading blog posts...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-12">
            <p className="text-red-600 mb-2">Error loading blog posts</p>
            <p className="text-charcoal-600 text-sm">{error}</p>
          </div>
        )}

        {/* Blog Posts Grid */}
        {!loading && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.id || index}
                className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-blue-100/50 group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ y: -8 }}
              >
                {/* Blog Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Blog Content */}
                <div className="p-6">
                  {/* Date and Author */}
                  <div className="flex items-center gap-4 text-sm text-charcoal-500 mb-3">
                    {post.date && (
                      <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    )}
                    {post.author && (
                      <>
                        <span>•</span>
                        <span>{post.author}</span>
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-charcoal-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Content Preview */}
                  <p className="text-charcoal-600 leading-relaxed mb-4 line-clamp-3">
                    {post.content}
                  </p>

                  {/* Read More Link */}
                  <a
                    href={post.slug ? `/blog/${post.slug}` : '#'}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 group/link"
                  >
                    Read More
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-charcoal-600">No blog posts available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Blog;

