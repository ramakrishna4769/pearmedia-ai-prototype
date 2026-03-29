import React from 'react';
import { Leaf } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <Leaf className="w-6 h-6 text-indigo-600" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">
            Pear<span className="text-indigo-600">Media</span> Lab
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500 font-medium bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
            Prototype v1.0
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
