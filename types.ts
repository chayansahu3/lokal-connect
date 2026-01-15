
export enum PostCategory {
  GENERAL = 'General',
  JOB = 'Job',
  ANNOUNCEMENT = 'Announcement',
  URGENT = 'Urgent'
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  category: PostCategory;
  content: string;
  timestamp: number;
  likes: number;
  comments: number;
  image?: string;
  location?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  location: string;
}

export type ViewType = 'feed' | 'jobs' | 'announcements' | 'profile' | 'ai';
