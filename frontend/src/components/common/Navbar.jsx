import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, Zap } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path 
      ? 'bg-blue-50 text-blue-700 px-3 py-2 rounded-md text-sm font-medium'
      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium';
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Smart Intelligence
              </span>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-4 items-center">
              <Link to="/" className={getLinkClass('/')}>
                <span className="flex items-center gap-2">
                  <Map className="w-4 h-4" /> Dashboard
                </span>
              </Link>
              <Link to="/prediction" className={getLinkClass('/prediction')}>
                <span className="flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Prediction
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
