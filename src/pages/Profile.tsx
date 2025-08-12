import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit, User, Mail, Calendar, BookOpen, Heart } from 'lucide-react';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';

export default function Profile() {
  const { user } = useAuth();
  const { blogs } = useBlog();
  const [activeTab, setActiveTab] = useState<'published' | 'drafts' | 'liked'>('published');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your profile</h2>
        </div>
      </div>
    );
  }

  const userBlogs = blogs.filter(blog => blog.author.id === user.id);
  const publishedBlogs = userBlogs.filter(blog => blog.published);
  const draftBlogs = userBlogs.filter(blog => !blog.published);
  const likedBlogs = blogs.filter(blog => blog.likedBy.includes(user.id));

  const getTabContent = () => {
    switch (activeTab) {
      case 'published':
        return publishedBlogs;
      case 'drafts':
        return draftBlogs;
      case 'liked':
        return likedBlogs;
      default:
        return publishedBlogs;
    }
  };

  const tabContent = getTabContent();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Header */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="relative">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-32 h-32 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-16 h-16 text-white" />
                  </div>
                )}
                <button className="absolute bottom-2 right-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200">
                  <Edit className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
                {user.bio && (
                  <p className="text-gray-600 mb-4 max-w-2xl">{user.bio}</p>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      Joined {format(new Date(user.createdAt), 'MMM yyyy')}
                    </span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-sm">{publishedBlogs.length} Posts</span>
                  </div>
                </div>

                <div className="flex justify-center md:justify-start">
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex space-x-8 px-8">
                {[
                  { key: 'published', label: 'Published', count: publishedBlogs.length, icon: BookOpen },
                  { key: 'drafts', label: 'Drafts', count: draftBlogs.length, icon: Edit },
                  { key: 'liked', label: 'Liked', count: likedBlogs.length, icon: Heart }
                ].map(({ key, label, count, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key as any)}
                    className={`flex items-center space-x-2 py-4 border-b-2 transition-colors duration-200 ${
                      activeTab === key
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{label}</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8">
              {tabContent.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <BookOpen className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {activeTab === 'published' && 'No published posts yet'}
                    {activeTab === 'drafts' && 'No drafts yet'}
                    {activeTab === 'liked' && 'No liked posts yet'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {activeTab === 'published' && 'Start writing your first blog post!'}
                    {activeTab === 'drafts' && 'Create a draft to get started'}
                    {activeTab === 'liked' && 'Like some posts to see them here'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {tabContent.map((blog, index) => (
                    <motion.div
                      key={blog.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                    >
                      <BlogCard blog={blog} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}