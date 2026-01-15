
import React, { useState, useEffect, useCallback } from 'react';
import { ViewType, Post, PostCategory } from './types';
import { CURRENT_USER, INITIAL_POSTS } from './constants';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import { getCommunitySummary, generateAIAssistance } from './services/lokalBot';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('feed');
  const [posts, setPosts] = useState<Post[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [communitySummary, setCommunitySummary] = useState<string>('Welcome to the neighborhood!');
  const [aiChat, setAiChat] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I am LokalBot, your community helper. I can help you find jobs, format posts, or answer community FAQs!' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Initialize data and "Cache"
  useEffect(() => {
    const cachedPosts = localStorage.getItem('lokal_posts');
    if (cachedPosts) {
      setPosts(JSON.parse(cachedPosts));
    } else {
      setPosts(INITIAL_POSTS);
    }
  }, []);

  // Update Summary whenever posts change (Local logic)
  useEffect(() => {
    const fetchSummary = async () => {
      const summary = await getCommunitySummary([]);
      setCommunitySummary(summary);
    };
    fetchSummary();
  }, [posts.length]);

  const savePosts = useCallback((newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem('lokal_posts', JSON.stringify(newPosts));
  }, []);

  const handleCreatePost = (content: string, category: PostCategory) => {
    const newPost: Post = {
      id: Date.now().toString(),
      userId: CURRENT_USER.id,
      userName: CURRENT_USER.name,
      userAvatar: CURRENT_USER.avatar,
      category,
      content,
      timestamp: Date.now(),
      likes: 0,
      comments: 0,
      location: CURRENT_USER.location
    };
    savePosts([newPost, ...posts]);
    setIsModalOpen(false);
    setCurrentView('feed');
  };

  const handleLike = (postId: string) => {
    const updated = posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    );
    savePosts(updated);
  };

  const handleAiChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setAiChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);

    const response = await generateAIAssistance(userMsg);
    setAiChat(prev => [...prev, { role: 'ai', text: response }]);
    setIsAiLoading(false);
  };

  const filteredPosts = posts.filter(p => {
    if (currentView === 'jobs') return p.category === PostCategory.JOB;
    if (currentView === 'announcements') return p.category === PostCategory.ANNOUNCEMENT || p.category === PostCategory.URGENT;
    return true;
  });

  return (
    <div className="mobile-container flex flex-col h-screen overflow-hidden">
      <Header location={CURRENT_USER.location} />
      
      <main className="flex-1 pb-20 overflow-y-auto scrollbar-hide">
        {currentView === 'feed' && (
          <div className="space-y-4 pt-4">
            {/* Local Summary Card */}
            <div className="mx-4 p-5 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-100">
              <div className="flex items-center gap-2 mb-2 opacity-90">
                <i className="fa-solid fa-bolt-lightning text-xs"></i>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">Community Pulse</h3>
              </div>
              <p className="text-sm font-medium leading-relaxed">
                {communitySummary}
              </p>
            </div>

            {/* Post Feed */}
            <div className="divide-y divide-gray-50">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} onLike={handleLike} />
              ))}
            </div>
          </div>
        )}

        {(currentView === 'jobs' || currentView === 'announcements') && (
          <div className="p-4">
            <h2 className="text-2xl font-black text-gray-900 mb-6 capitalize tracking-tight">{currentView}</h2>
            {filteredPosts.length > 0 ? (
              <div className="divide-y divide-gray-50 -mx-4">
                {filteredPosts.map(post => (
                  <PostCard key={post.id} post={post} onLike={handleLike} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 px-10">
                <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fa-solid fa-ghost text-gray-200 text-3xl"></i>
                </div>
                <h4 className="text-gray-900 font-bold mb-2">Quiet in the neighborhood</h4>
                <p className="text-gray-400 text-sm">No new {currentView} have been posted yet. Why not be the first?</p>
              </div>
            )}
          </div>
        )}

        {currentView === 'profile' && (
          <div className="p-8">
            <div className="flex flex-col items-center mb-10">
              <div className="relative group cursor-pointer">
                <img src={CURRENT_USER.avatar} alt="Profile" className="w-28 h-28 rounded-full border-4 border-white shadow-2xl object-cover transition-transform group-active:scale-95" />
                <div className="absolute bottom-1 right-1 bg-blue-600 text-white w-8 h-8 rounded-full shadow-lg border-2 border-white flex items-center justify-center">
                  <i className="fa-solid fa-pencil text-[10px]"></i>
                </div>
              </div>
              <h2 className="mt-5 text-2xl font-black text-gray-900">{CURRENT_USER.name}</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                <i className="fa-solid fa-location-dot"></i> {CURRENT_USER.location}
              </p>
            </div>

            <div className="space-y-3">
              {[
                { icon: 'fa-feather', label: 'My Timeline', count: posts.filter(p => p.userId === CURRENT_USER.id).length },
                { icon: 'fa-bookmark', label: 'Bookmarked', count: 12 },
                { icon: 'fa-users-viewfinder', label: 'Local Groups', count: 4 },
                { icon: 'fa-sliders', label: 'Settings', count: null }
              ].map((item, idx) => (
                <button key={idx} className="w-full flex items-center justify-between p-5 bg-white border border-gray-100 rounded-3xl hover:bg-gray-50 active:scale-[0.98] transition-all group shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <i className={`fa-solid ${item.icon}`}></i>
                    </div>
                    <span className="font-bold text-gray-700">{item.label}</span>
                  </div>
                  {item.count !== null ? (
                    <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-black">{item.count}</span>
                  ) : (
                    <i className="fa-solid fa-chevron-right text-gray-200 text-xs"></i>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {currentView === 'ai' && (
          <div className="flex flex-col h-[calc(100vh-120px)] bg-gray-50/50">
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide">
              {aiChat.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-gray-900 text-white rounded-br-none' 
                      : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 p-5 rounded-3xl rounded-bl-none flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAiChat()}
                  placeholder="Ask LokalBot for help..."
                  className="w-full pl-5 pr-14 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                />
                <button 
                  onClick={handleAiChat}
                  disabled={!chatInput.trim() || isAiLoading}
                  className="absolute right-2 top-2 w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
                >
                  <i className="fa-solid fa-paper-plane-up text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      {currentView === 'feed' && (
        <button 
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-24 right-6 sm:right-[calc(50%-200px)] w-16 h-16 bg-gray-900 text-white rounded-3xl shadow-2xl flex items-center justify-center text-2xl hover:bg-blue-600 active:scale-90 transition-all z-40"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      )}

      {isModalOpen && (
        <CreatePostModal 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleCreatePost} 
        />
      )}

      <BottomNav currentView={currentView} onViewChange={setCurrentView} />
    </div>
  );
};

export default App;
