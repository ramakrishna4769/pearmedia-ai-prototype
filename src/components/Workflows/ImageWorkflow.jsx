import React, { useState, useRef } from 'react';
import { Upload, Shuffle, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { analyzeImage, generateImage } from '../../utils/apiHelpers';
import ImageCard from '../Shared/ImageCard';

const ImageWorkflow = () => {
  const [sourceImage, setSourceImage] = useState(null);
  const [analysisText, setAnalysisText] = useState('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState('');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSourceImage(reader.result);
      setAnalysisText('');
      setGeneratedImageUrl('');
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeAndGenerate = async () => {
    if (!sourceImage) return;
    
    setError('');
    setIsAnalyzing(true);
    let analysisResult = '';
    
    try {
      analysisResult = await analyzeImage(sourceImage);
      setAnalysisText(analysisResult);
    } catch (err) {
      setError(err.message);
      setIsAnalyzing(false);
      return;
    }
    
    setIsAnalyzing(false);
    setIsGenerating(true);

    try {
      const variationPrompt = `A visually distinct but faithful artistic variation of the following context: ${analysisResult}. Make it hyper-detailed, high quality, masterpiece.`;
      const url = await generateImage(variationPrompt);
      setGeneratedImageUrl(url);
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
            Source Image
          </h2>
          
          <div 
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${sourceImage ? 'border-indigo-300 bg-indigo-50/50' : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'}`}
            onClick={() => !isAnalyzing && !isGenerating && fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleImageUpload}
              disabled={isAnalyzing || isGenerating}
            />
            {sourceImage ? (
              <img src={sourceImage} alt="Source" className="max-h-64 mx-auto rounded-lg object-contain shadow-sm" />
            ) : (
              <div className="flex flex-col items-center">
                <div className="p-4 bg-indigo-50 rounded-full mb-4">
                  <Upload className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="font-semibold text-gray-900">Click to upload</h3>
                <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 5MB</p>
              </div>
            )}
          </div>

          <button
            onClick={handleAnalyzeAndGenerate}
            disabled={!sourceImage || isAnalyzing || isGenerating}
            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {(isAnalyzing || isGenerating) ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shuffle className="w-5 h-5" />}
            {isAnalyzing ? 'Analyzing Image via Vision...' : isGenerating ? 'Generating Variation...' : 'Analyze & Create Variation'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Analysis Result */}
        <div className={`glass-panel p-6 rounded-2xl transition-all duration-500 ${analysisText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 hidden'}`}>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Extracted Context
          </h3>
          <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
            {analysisText}
          </p>
        </div>
      </div>

      {/* Output Panel */}
      <div className="h-full">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600">2</span>
          Generated Variation
        </h2>
        <ImageCard imageUrl={generatedImageUrl} isLoading={isAnalyzing || isGenerating} altText="Image Variation" />
      </div>
    </div>
  );
};

export default ImageWorkflow;
