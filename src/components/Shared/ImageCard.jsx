import React from 'react';
import { Download, Sparkles } from 'lucide-react';

const ImageCard = ({ imageUrl, isLoading, altText = "Generated Artwork" }) => {
  return (
    <div className="relative group rounded-xl overflow-hidden glass-panel aspect-square flex items-center justify-center bg-gray-100">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-indigo-400">
          <Sparkles className="w-10 h-10 mb-3 animate-pulse" />
          <span className="text-sm font-medium">Crafting pixels...</span>
        </div>
      ) : imageUrl ? (
        <>
          <img 
            src={imageUrl} 
            alt={altText} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <a 
              href={imageUrl} 
              download="pearmedia-generation.png"
              className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
          </div>
        </>
      ) : (
        <div className="text-gray-400 flex flex-col items-center">
          <Sparkles className="w-8 h-8 mb-2 opacity-50" />
          <span className="text-sm">No image generated yet</span>
        </div>
      )}
    </div>
  );
};

export default ImageCard;
