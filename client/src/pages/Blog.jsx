import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import Loader from '../components/Loader';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';
import { posts as mockPosts } from '../data';

const Blog = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axiosInstance.get(`/posts/${slug}`);
        setPost(res.data);
        // Update view count
        await axiosInstance.patch(`/posts/view/${res.data.id}`);
        // Fetch related posts
        const relatedRes = await axiosInstance.get(`/posts/category/${res.data.category}`);
        setRelatedPosts(relatedRes.data.filter(p => p.id !== res.data.id).slice(0, 3));
      } catch (error) {
        // Fallback to mock data
        const foundPost = mockPosts.find(p => p.slug === slug);
        if (foundPost) {
          setPost(foundPost);
          const related = mockPosts.filter(p => p.category === foundPost.category && p.id !== foundPost.id).slice(0, 3);
          setRelatedPosts(related);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  const handleSave = async () => {
    if (!user) return;
    try {
      await axiosInstance.post('/posts/save', { postId: post.id });
      setSaved(!saved);
    } catch (error) {
      console.error(error);
    }
  };

  const calculateReadingTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(' ').length;
    return Math.ceil(words / wordsPerMinute);
  };

  if (loading) return <Loader />;

  if (!post) return <div className="text-center py-8">Post not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <article>
        {post.featuredImage && (
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-64 object-cover rounded-lg mb-8"
          />
        )}
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">{post.title}</h1>
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600 dark:text-gray-400">
            By {post.author} • {new Date(post.createdAt).toLocaleDateString()} • {calculateReadingTime(post.content)} min read
          </div>
          {user && (
            <button
              onClick={handleSave}
              className={`px-4 py-2 rounded ${saved ? 'bg-green-500' : 'bg-blue-500'} text-white hover:opacity-80`}
            >
              {saved ? 'Saved' : 'Save'}
            </button>
          )}
        </div>
        <div className="prose dark:prose-invert max-w-none mb-8" dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="flex flex-wrap gap-2 mb-8">
          {post.tags && post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Blog;