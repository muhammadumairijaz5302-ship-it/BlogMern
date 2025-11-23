import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import CategoryMenu from '../components/CategoryMenu';
import { posts as mockPosts } from '../data';

const Category = () => {
  const { name } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axiosInstance.get(`/posts/category/${name}`);
        setPosts(res.data);
      } catch (error) {
        // Fallback to mock data
        const filteredPosts = mockPosts.filter(post => post.category === name);
        setPosts(filteredPosts);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [name]);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Posts in {name}</h1>
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">No posts found in this category.</p>
          )}
        </div>
        <div className="lg:col-span-1">
          <CategoryMenu />
        </div>
      </div>
    </div>
  );
};

export default Category;