
import React, { useState } from 'react';
import { PostCategory } from '../types';

interface CreatePostModalProps {
  onClose: () => void;
  onSubmit: (content: string, category: PostCategory) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PostCategory>(PostCategory.GENERAL);
  const [isFormatting, setIsFormatting] = useState(false);

  const handleQuickFormat = () => {
    if (!content.trim()) return;
    setIsFormatting(true);
    
    // Simple local formatting: trim, capitalize first letter, add period if missing
    setTimeout(() => {
      let formatted = content.trim();
      if (formatted.length > 0) {
        formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
        if (!['.', '!', '?'].includes(formatted.slice(-1))) {
          formatted += '.';
        }
      }
      setContent(formatted);
      setIsFormatting(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
      <div className="w-full max-w-[480px] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-medium px-2">Cancel</button>
          <h2 className="font-bold text-gray-900">New Post</h2>
          <button 
            disabled={!content.trim()}
            onClick={() => onSubmit(content, category)}
            className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${
              content.trim() ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-400'
            }`}
          >
            Post
          </button>
        </div>

        <div className="p-5 space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {Object.values(PostCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  category === cat ? 'bg-blue-600 text-white shadow-md shadow-blue-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share something with your neighbors..."
            className="w-full min-h-[180px] p-0 text-lg border-none focus:ring-0 placeholder-gray-300 resize-none font-light leading-relaxed"
          />

          <div className="flex items-center justify-between pt-4 border-t border-gray-50">
            <div className="flex gap-5 text-gray-400">
              <button className="hover:text-blue-600 transition-colors">
                <i className="fa-regular fa-image text-xl"></i>
              </button>
              <button className="hover:text-blue-600 transition-colors">
                <i className="fa-solid fa-location-dot text-xl"></i>
              </button>
              <button className="hover:text-blue-600 transition-colors">
                <i className="fa-solid fa-hashtag text-xl"></i>
              </button>
            </div>
            <button 
              onClick={handleQuickFormat}
              disabled={isFormatting || !content.trim()}
              className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-bold shadow-sm disabled:opacity-50 active:scale-95 transition-all"
            >
              <i className={`fa-solid ${isFormatting ? 'fa-circle-notch fa-spin' : 'fa-wand-magic'}`}></i>
              {isFormatting ? 'Formatting...' : 'Quick Clean'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
