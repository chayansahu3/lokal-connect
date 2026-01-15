
import React from 'react';
import { Post, PostCategory } from '../types';

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
  const getCategoryColor = (category: PostCategory) => {
    switch (category) {
      case PostCategory.JOB: return 'bg-blue-100 text-blue-700';
      case PostCategory.ANNOUNCEMENT: return 'bg-purple-100 text-purple-700';
      case PostCategory.URGENT: return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="bg-white border-b border-gray-100 p-4 transition-all hover:bg-gray-50 active:bg-gray-100">
      <div className="flex items-start gap-3">
        <img src={post.userAvatar} alt={post.userName} className="w-10 h-10 rounded-full object-cover shadow-sm" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{post.userName}</h3>
              <p className="text-xs text-gray-500">{getTimeAgo(post.timestamp)} {post.location ? `• ${post.location}` : ''}</p>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${getCategoryColor(post.category)}`}>
              {post.category}
            </span>
          </div>
          
          <p className="mt-2 text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>

          {post.image && (
            <div className="mt-3 rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img src={post.image} alt="Post content" className="w-full h-auto object-cover max-h-60" />
            </div>
          )}

          <div className="mt-4 flex items-center gap-6 text-gray-500">
            <button 
              onClick={() => onLike(post.id)}
              className="flex items-center gap-1.5 hover:text-red-500 transition-colors"
            >
              <i className="fa-regular fa-heart"></i>
              <span className="text-xs font-medium">{post.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-blue-500 transition-colors">
              <i className="fa-regular fa-comment"></i>
              <span className="text-xs font-medium">{post.comments}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-green-500 transition-colors ml-auto">
              <i className="fa-solid fa-share-nodes"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
