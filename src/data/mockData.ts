import { User, Blog, Comment } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'Frontend developer passionate about React and TypeScript',
    role: 'user',
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'UX Designer and tech writer',
    role: 'user',
    createdAt: '2024-01-10T10:30:00Z',
  },
  {
    id: '3',
    email: 'admin@example.com',
    name: 'Admin User',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'Platform administrator',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

export const mockComments: Comment[] = [
  {
    id: '1',
    content: 'Great article! Really helpful insights.',
    author: mockUsers[1],
    blogId: '1',
    createdAt: '2024-01-16T14:20:00Z',
  },
  {
    id: '2',
    content: 'Thanks for sharing this. Looking forward to more posts.',
    author: mockUsers[0],
    blogId: '1',
    createdAt: '2024-01-16T16:45:00Z',
  },
];

export const mockBlogs: Blog[] = [
  {
    id: '1',
    title: 'Getting Started with React 18 and TypeScript',
    content: `<p>React 18 introduced several exciting features that make building modern web applications even more enjoyable. In this comprehensive guide, we'll explore the key features and how to get started with TypeScript.</p>

<h3>Concurrent Features</h3>
<p>React 18's concurrent features allow your app to stay responsive by rendering components in the background and prioritizing urgent updates.</p>

<h3>Automatic Batching</h3>
<p>React now automatically batches all state updates, regardless of where they come from, leading to better performance out of the box.</p>

<h3>Suspense Improvements</h3>
<p>Suspense has been enhanced to work better with server-side rendering and data fetching libraries.</p>`,
    excerpt: 'Learn about React 18\'s exciting new features and how to integrate them with TypeScript for better development experience.',
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    category: 'Frontend',
    author: mockUsers[0],
    likes: 24,
    likedBy: ['2', '3'],
    comments: mockComments.filter(c => c.blogId === '1'),
    createdAt: '2024-01-15T12:00:00Z',
    updatedAt: '2024-01-15T12:00:00Z',
    published: true,
  },
  {
    id: '2',
    title: 'Design Systems: Building Consistent User Experiences',
    content: `<p>Design systems are the backbone of modern product development, ensuring consistency and efficiency across teams and products.</p>

<h3>What is a Design System?</h3>
<p>A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build applications.</p>

<h3>Benefits of Design Systems</h3>
<ul>
<li>Consistency across products</li>
<li>Faster development cycles</li>
<li>Better collaboration between design and development</li>
<li>Easier maintenance and updates</li>
</ul>

<h3>Getting Started</h3>
<p>Start small with a few core components and gradually expand your system based on actual needs.</p>`,
    excerpt: 'Discover how design systems can transform your product development process and create consistent user experiences.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    category: 'Design',
    author: mockUsers[1],
    likes: 18,
    likedBy: ['1'],
    comments: [],
    createdAt: '2024-01-14T09:30:00Z',
    updatedAt: '2024-01-14T09:30:00Z',
    published: true,
  },
  {
    id: '3',
    title: 'The Future of Web Development: Trends to Watch in 2024',
    content: `<p>The web development landscape continues to evolve rapidly. Here are the key trends shaping the future of web development in 2024.</p>

<h3>AI-Powered Development Tools</h3>
<p>AI assistants are becoming indispensable for code generation, debugging, and optimization.</p>

<h3>Edge Computing</h3>
<p>Moving computation closer to users for better performance and user experience.</p>

<h3>Web Assembly (WASM)</h3>
<p>Enabling high-performance applications in the browser with near-native speed.</p>`,
    excerpt: 'Explore the cutting-edge trends and technologies that will define web development in 2024 and beyond.',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    category: 'Technology',
    author: mockUsers[0],
    likes: 32,
    likedBy: ['1', '2'],
    comments: [],
    createdAt: '2024-01-13T15:45:00Z',
    updatedAt: '2024-01-13T15:45:00Z',
    published: true,
  },
];

export const categories = ['All', 'Frontend', 'Design', 'Technology', 'Backend', 'Mobile', 'DevOps'];