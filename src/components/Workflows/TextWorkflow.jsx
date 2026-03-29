import React, { useState } from 'react';
import { Wand2, Image as ImageIcon, Check, Loader2 } from 'lucide-react';
import { enhancePrompt, generateImage } from '../../utils/apiHelpers';
import ImageCard from '../Shared/ImageCard';

const TextWorkflow = () => {
  const [prompt, setPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    setError('');
    try {
      const result = await enhancePrompt(prompt);
      setEnhancedPrompt(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!enhancedPrompt.trim()) return;
    setIsGenerating(true);
    setError('');
    try {
      const url = await generateImage(enhancedPrompt);
      setImageUrl(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Panel */}
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600">1</span>
            Initial Concept
          </h2>
          <textarea
            className="w-full border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all"
            rows="4"
            placeholder="E.g., A cute cat..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button
            onClick={handleEnhance}
            disabled={!prompt.trim() || isEnhancing}
            className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {isEnhancing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {isEnhancing ? 'Enhancing via NLP...' : 'Enhance Prompt'}
          </button>
        </div>

        {/* Approval Panel */}
        <div className={`glass-panel p-6 rounded-2xl transition-all duration-500 ${enhancedPrompt ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4 pointer-events-none'}`}>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600">2</span>
            Review & Edit
          </h2>
          <textarea
            className="w-full border border-indigo-200 bg-indigo-50/30 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            rows="4"
            value={enhancedPrompt}
            onChange={(e) => setEnhancedPrompt(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={!enhancedPrompt.trim() || isGenerating}
            className="mt-4 w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImageIcon className="w-5 h-5" />}
            {isGenerating ? 'Generating Image...' : 'Approve & Generate'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}
      </div>

      {/* Output Panel */}
      <div className="h-full">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600">3</span>
          Final Output
        </h2>
        <ImageCard imageUrl={imageUrl} isLoading={isGenerating} />
      </div>
    </div>
  );
};

export default TextWorkflow;
