import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import { Blog } from '../types';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const { user, isAuthenticated } = useAuth();
  const { toggleLike } = useBlog();

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAuthenticated && user) {
      toggleLike(blog.id, user.id);
    }
  };

  const isLiked = user ? blog.likedBy.includes(user.id) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <Link to={`/blog/${blog.id}`}>
        {blog.image && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                {blog.category}
              </span>
            </div>
          </div>
        )}

        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
            {blog.title}
          </h2>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {blog.excerpt}
          </p>

          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-2">
              {blog.author.avatar ? (
                <img
                  src={blog.author.avatar}
                  alt={blog.author.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="w-3 h-3 text-gray-600" />
                </div>
              )}
              <span>{blog.author.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(blog.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-1 transition-colors duration-200 ${
                  isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm">{blog.likes}</span>
              </button>
              
              <div className="flex items-center space-x-1 text-gray-500">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">{blog.comments.length}</span>
              </div>
            </div>

            <span className="text-blue-600 text-sm font-medium group-hover:underline">
              Read more
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}