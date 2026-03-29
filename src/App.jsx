import React, { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import TextWorkflow from './components/Workflows/TextWorkflow';
import ImageWorkflow from './components/Workflows/ImageWorkflow';

function App() {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('text')}
                className={`${
                  activeTab === 'text'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg transition-colors`}
              >
                Creative Studio (Text to Image)
              </button>
              <button
                onClick={() => setActiveTab('image')}
                className={`${
                  activeTab === 'image'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg transition-colors`}
              >
                Style Lab (Image Variations)
              </button>
            </nav>
          </div>
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === 'text' ? <TextWorkflow /> : <ImageWorkflow />}
        </div>
      </main>
    </div>
  );
}

export default App;
