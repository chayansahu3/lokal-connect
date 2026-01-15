
import { Post, PostCategory, User } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@example.com',
  avatar: 'https://picsum.photos/seed/alex/150/150',
  location: 'Downtown Springfield'
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    userId: 'u2',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://picsum.photos/seed/sarah/150/150',
    category: PostCategory.GENERAL,
    content: 'The new community garden is finally open! Come by tomorrow at 10 AM for the ribbon cutting. 🌿',
    timestamp: Date.now() - 3600000,
    likes: 24,
    comments: 5,
    image: 'https://picsum.photos/seed/garden/800/450',
    location: 'Central Park'
  },
  {
    id: '2',
    userId: 'u3',
    userName: 'Main St. Bakery',
    userAvatar: 'https://picsum.photos/seed/bakery/150/150',
    category: PostCategory.JOB,
    content: 'We are hiring a part-time barista! Early shifts, great tips. Drop off your resume today! ☕️',
    timestamp: Date.now() - 7200000,
    likes: 12,
    comments: 2,
    location: 'Main Street'
  },
  {
    id: '3',
    userId: 'u4',
    userName: 'City Council',
    userAvatar: 'https://picsum.photos/seed/council/150/150',
    content: 'Road work scheduled for Oak Avenue this weekend. Expect delays and plan alternate routes.',
    timestamp: Date.now() - 14400000,
    likes: 45,
    comments: 18,
    // Fix: Removed duplicate category property on line 43 to resolve error on line 48
    category: PostCategory.URGENT
  }
];