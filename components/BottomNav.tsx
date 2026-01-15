
import React from 'react';
import { ViewType } from '../types';

interface BottomNavProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  const navItems: { view: ViewType; icon: string; label: string }[] = [
    { view: 'feed', icon: 'fa-house', label: 'Home' },
    { view: 'jobs', icon: 'fa-briefcase', label: 'Jobs' },
    { view: 'ai', icon: 'fa-wand-magic-sparkles', label: 'LokalAI' },
    { view: 'announcements', icon: 'fa-bullhorn', label: 'News' },
    { view: 'profile', icon: 'fa-user', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-200 flex justify-around items-center h-16 px-2 z-50">
      {navItems.map((item) => (
        <button
          key={item.view}
          onClick={() => onViewChange(item.view)}
          className={`flex flex-col items-center justify-center w-full h-full transition-all ${
            currentView === item.view ? 'text-blue-600' : 'text-gray-400'
          }`}
        >
          <i className={`fa-solid ${item.icon} text-lg mb-0.5`}></i>
          <span className="text-[10px] font-medium">{item.label}</span>
          {currentView === item.view && (
            <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5"></div>
          )}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
