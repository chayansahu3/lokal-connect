
import React from 'react';

interface HeaderProps {
  location: string;
}

const Header: React.FC<HeaderProps> = ({ location }) => {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 h-14 flex items-center px-4 justify-between z-40">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
          <i className="fa-solid fa-location-dot text-white text-xs"></i>
        </div>
        <div>
          <h1 className="text-sm font-bold text-gray-900 leading-tight">LokalConnect</h1>
          <p className="text-[10px] text-gray-500 flex items-center gap-1 uppercase tracking-wider font-bold">
            {location} <i className="fa-solid fa-chevron-down text-[8px]"></i>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 text-gray-400 hover:text-gray-600">
          <i className="fa-solid fa-magnifying-glass text-lg"></i>
        </button>
        <button className="relative p-2 text-gray-400 hover:text-gray-600">
          <i className="fa-solid fa-bell text-lg"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
