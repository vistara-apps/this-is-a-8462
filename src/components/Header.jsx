import React from 'react';
import { Bell, User, Settings } from 'lucide-react';

const Header = () => {
  return (
    <header className="surface border-b border-gray-700 p-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-dark-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CS</span>
          </div>
          <h1 className="text-xl font-bold text-dark-text-primary">ClaimSnap AI</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-dark-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-dark-text-secondary" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-dark-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-dark-text-secondary">John Adjuster</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;