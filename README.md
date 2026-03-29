# Pear Media AI Prototype

This repository contains the requested 6-hour MVP demonstrating dual AI workflows integrated into a slick React prototype. 

Built with **React 18 + Vite**, **TailwindCSS**, and **Lucide React**. Interfacing with **Google Gemini 1.5 Flash** (Text + Multimodal Vision) and **Hugging Face** (Image Generation).

## Features

- ✨ **Clean Tech UI:** Premium aesthetics using glassmorphism, fluid micro-animations, and modern dual-pane routing.
- 💬 **Workflow A (Creative Studio):**
  - **Input:** User writes a simple, raw prompt (e.g. "a cat")
  - **NLP Enhancement:** Google Gemini instantly engineers it into an advanced, stylistic prompt suitable for HD generation.
  - **Human-in-the-Loop:** User can selectively approve or manually tweak the enhanced prompt before generation.
  - **Generation:** Prompt is sent to Hugging Face Inference API to generate striking High-Definition visual art.
- 🖼️ **Workflow B (Style Lab):**
  - **Input:** User uploads a local image via an intuitive drag/click interface.
  - **Vision Analysis:** Multimodal Gemini Vision processes the image to extract 'Color Palette', 'Lighting', 'Main objects', and 'Artistic style'.
  - **Re-Generation:** Creates a brand-new distinct image variation using the extracted core concepts.

## Setup Instructions

1. **Clone & Install**
   ```bash
   git clone https://github.com/your-username/pearmedia-ai-prototype.git
   cd pearmedia-ai-prototype
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the root directory and add your API keys:
   ```env
   VITE_GEMINI_API_KEY=your_google_gemini_api_key
   VITE_HF_API_KEY=your_hugging_face_api_key
   ```
   *Note: Both Google AI Studio (Gemini) and Hugging Face offer powerful completely free API tiers perfect for this assignment.*

3. **Run Locally**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`. 

## Project Structure
- `/src/components/Workflows`: Core domain logic for parsing text & imagery.
- `/src/utils/apiHelpers.js`: Centralized clean abstractions for all `axios` API calls avoiding leaky abstractions.
- `/index.css`: Pre-configured global styling tokens and Tailwind directives.

## Final Submission Checklist 
- [ ] Push to GitHub
- [ ] Deploy to Vercel/Netlify (Requires adding the API keys under Dashboard > Environment Variables)
- [ ] Record the 5-min Demo using Loom/OBS.
