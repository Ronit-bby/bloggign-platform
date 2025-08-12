import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Blog, BlogState } from '../types';
import { mockBlogs } from '../data/mockData';

interface BlogAction {
  type: 'SET_BLOGS' | 'SET_CURRENT_BLOG' | 'SET_LOADING' | 'ADD_BLOG' | 'UPDATE_BLOG' | 'DELETE_BLOG' | 'TOGGLE_LIKE' | 'ADD_COMMENT' | 'SET_SEARCH_QUERY' | 'SET_CATEGORY';
  payload?: any;
}

interface BlogContextType extends BlogState {
  createBlog: (blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'likedBy' | 'comments'>) => void;
  updateBlog: (id: string, blog: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;
  toggleLike: (blogId: string, userId: string) => void;
  addComment: (blogId: string, content: string, userId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  getBlogById: (id: string) => Blog | undefined;
  getFilteredBlogs: () => Blog[];
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

const blogReducer = (state: BlogState, action: BlogAction): BlogState => {
  switch (action.type) {
    case 'SET_BLOGS':
      return { ...state, blogs: action.payload, isLoading: false };
    case 'SET_CURRENT_BLOG':
      return { ...state, currentBlog: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ADD_BLOG':
      return { ...state, blogs: [action.payload, ...state.blogs] };
    case 'UPDATE_BLOG':
      return {
        ...state,
        blogs: state.blogs.map(blog => 
          blog.id === action.payload.id ? { ...blog, ...action.payload } : blog
        )
      };
    case 'DELETE_BLOG':
      return {
        ...state,
        blogs: state.blogs.filter(blog => blog.id !== action.payload)
      };
    case 'TOGGLE_LIKE':
      return {
        ...state,
        blogs: state.blogs.map(blog => {
          if (blog.id === action.payload.blogId) {
            const isLiked = blog.likedBy.includes(action.payload.userId);
            return {
              ...blog,
              likes: isLiked ? blog.likes - 1 : blog.likes + 1,
              likedBy: isLiked 
                ? blog.likedBy.filter(id => id !== action.payload.userId)
                : [...blog.likedBy, action.payload.userId]
            };
          }
          return blog;
        })
      };
    case 'ADD_COMMENT':
      return {
        ...state,
        blogs: state.blogs.map(blog => {
          if (blog.id === action.payload.blogId) {
            return {
              ...blog,
              comments: [...blog.comments, action.payload.comment]
            };
          }
          return blog;
        })
      };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    default:
      return state;
  }
};

const initialState: BlogState = {
  blogs: [],
  currentBlog: null,
  isLoading: true,
  searchQuery: '',
  selectedCategory: 'All',
};

export function BlogProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(blogReducer, initialState);

  useEffect(() => {
    // Load mock data
    setTimeout(() => {
      dispatch({ type: 'SET_BLOGS', payload: mockBlogs });
    }, 500);
  }, []);

  const createBlog = (blogData: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'likedBy' | 'comments'>) => {
    const newBlog: Blog = {
      ...blogData,
      id: String(Date.now()),
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_BLOG', payload: newBlog });
  };

  const updateBlog = (id: string, blogData: Partial<Blog>) => {
    dispatch({ 
      type: 'UPDATE_BLOG', 
      payload: { ...blogData, id, updatedAt: new Date().toISOString() }
    });
  };

  const deleteBlog = (id: string) => {
    dispatch({ type: 'DELETE_BLOG', payload: id });
  };

  const toggleLike = (blogId: string, userId: string) => {
    dispatch({ type: 'TOGGLE_LIKE', payload: { blogId, userId } });
  };

  const addComment = (blogId: string, content: string, userId: string) => {
    // This would normally get user data from context
    const mockUser = { id: userId, name: 'Current User', email: '', role: 'user' as const, createdAt: '' };
    const comment = {
      id: String(Date.now()),
      content,
      author: mockUser,
      blogId,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMMENT', payload: { blogId, comment } });
  };

  const setSearchQuery = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const setSelectedCategory = (category: string) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
  };

  const getBlogById = (id: string) => {
    return state.blogs.find(blog => blog.id === id);
  };

  const getFilteredBlogs = () => {
    let filtered = state.blogs;

    if (state.selectedCategory !== 'All') {
      filtered = filtered.filter(blog => blog.category === state.selectedCategory);
    }

    if (state.searchQuery) {
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        blog.author.name.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <BlogContext.Provider value={{
      ...state,
      createBlog,
      updateBlog,
      deleteBlog,
      toggleLike,
      addComment,
      setSearchQuery,
      setSelectedCategory,
      getBlogById,
      getFilteredBlogs,
    }}>
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
}