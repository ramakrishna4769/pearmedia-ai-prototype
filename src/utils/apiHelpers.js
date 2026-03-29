import axios from 'axios';

// Google Gemini API endpoints
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const HF_API_KEY = import.meta.env.VITE_HF_API_KEY;

// Using Gemini 1.5 Flash for both text and vision
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const enhancePrompt = async (userPrompt) => {
  try {
    const response = await axios.post(GEMINI_URL, {
      contents: [{
        parts: [{ 
          text: `You are an expert prompt engineer. Transform the following simple request into a single highly descriptive, professional prompt (max 50 words) suitable for an image generator like Stable Diffusion. Include details about lighting, camera angle, and artistic style. Do not include introductory text, just return the enhanced prompt. User request: "${userPrompt}"` 
        }]
      }],
      generationConfig: {
        temperature: 0.7,
      }
    });
    
    return response.data.candidates[0].content.parts[0].text.trim();
  } catch (error) {
    console.error("Enhancement failed:", error);
    throw new Error(error.response?.data?.error?.message || "Failed to enhance prompt. Check your Gemini API Key.");
  }
};

export const analyzeImage = async (base64DataUrl) => {
  try {
    // Extract base64 part
    const base64Content = base64DataUrl.split(',')[1];
    const mimeType = base64DataUrl.substring(base64DataUrl.indexOf(":")+1, base64DataUrl.indexOf(";"));
    
    const response = await axios.post(GEMINI_URL, {
      contents: [{
        parts: [
          { text: "Analyze this image. Briefly describe the 1. Main Objects, 2. Color Palette, 3. Artistic Style, and 4. Lighting. Return the response as a simple comma-separated string suitable to be used as an image generation prompt. Keep it concise, under 40 words." },
          { 
            inlineData: {
              mimeType: mimeType,
              data: base64Content
            }
          }
        ]
      }],
      generationConfig: {
        temperature: 0.4,
      }
    });

    return response.data.candidates[0].content.parts[0].text.trim();
  } catch (error) {
    console.error("Analysis failed:", error);
    throw new Error("Failed to analyze image. Check your Gemini API connection.");
  }
};

export const generateImage = async (prompt) => {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      { inputs: prompt },
      {
        headers: {
          "Authorization": `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        responseType: 'blob' // We want the raw image bytes
      }
    );
    
    // Create a local object URL for the image
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Image generation failed:", error);
    throw new Error("Failed to generate image. Hugging Face might be cold-booting or the key is invalid.");
  }
};
