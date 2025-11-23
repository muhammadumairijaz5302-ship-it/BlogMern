import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { posts as mockPosts } from '../data';

const CategoryMenu = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get('/posts');
        const uniqueCategories = [...new Set(res.data.map(post => post.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        // Fallback to mock data
        const uniqueCategories = [...new Set(mockPosts.map(post => post.category))];
        setCategories(uniqueCategories);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Categories</h3>
      <ul className="space-y-2">
        {categories.map((category, index) => (
          <li key={index}>
            <Link
              to={`/category/${category}`}
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500"
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryMenu;