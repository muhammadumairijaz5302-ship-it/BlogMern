import React, { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import CategoryMenu from '../components/CategoryMenu';
import { posts as mockPosts } from '../data';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [trendingPosts, setTrendingPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axiosInstance.get('/posts');
        const allPosts = res.data;
        setPosts(allPosts);
        setFeaturedPosts(allPosts.slice(0, 3)); // Assume first 3 are featured
        setLatestPosts(allPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
        setTrendingPosts(allPosts.sort((a, b) => b.views - a.views).slice(0, 5));
      } catch (error) {
        // Fallback to mock data
        const allPosts = mockPosts;
        setPosts(allPosts);
        setFeaturedPosts(allPosts.slice(0, 3));
        setLatestPosts(allPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
        setTrendingPosts(allPosts.sort((a, b) => b.views - a.views).slice(0, 5));
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {/* Featured Posts */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Featured Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          {/* Latest Posts */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Latest Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          {/* Trending Posts */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Trending Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trendingPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <CategoryMenu />
        </div>
      </div>
    </div>
  );
};

export default Home;