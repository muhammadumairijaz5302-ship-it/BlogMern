import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import { posts as mockPosts } from '../data';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      const fetchResults = async () => {
        try {
          const res = await axiosInstance.get(`/posts/search?q=${query}`);
          setPosts(res.data);
        } catch (error) {
          // Fallback to mock data
          const filteredPosts = mockPosts.filter(post =>
            post.title.toLowerCase().includes(query.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
            post.content.toLowerCase().includes(query.toLowerCase())
          );
          setPosts(filteredPosts);
        } finally {
          setLoading(false);
        }
      };
      fetchResults();
    } else {
      setLoading(false);
    }
  }, [query]);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
        Search Results for "{query}"
      </h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 dark:text-gray-400 text-center py-8">No results found.</p>
      )}
    </div>
  );
};

export default Search;