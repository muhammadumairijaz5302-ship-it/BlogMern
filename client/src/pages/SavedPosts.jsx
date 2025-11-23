import React, { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

const SavedPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const fetchSavedPosts = async () => {
        try {
          const res = await axiosInstance.get('/posts/saved');
          setPosts(res.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchSavedPosts();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) return <div className="text-center py-8">Please login to view saved posts.</div>;

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Saved Posts</h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 dark:text-gray-400">No saved posts yet.</p>
      )}
    </div>
  );
};

export default SavedPosts;