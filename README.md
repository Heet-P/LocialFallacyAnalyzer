# Ad Fallacy Analyzer Web App

A Next.js-based web application that allows users to upload MP4 video or MP3 audio advertisement files. The system uses NVIDIA NIM AI models to analyze the content, transcribe it, and identify logical fallacies used in the ad, providing explanations for each detected fallacy.

## Features

- **File Upload**: Drag-and-drop zone for MP4/MP3 files (up to 200MB)
- **Transcription**: Automatic transcription using NVIDIA NIM Speech-to-Text
- **Fallacy Detection**: AI-powered analysis to identify logical fallacies with confidence scores and explanations
- **Results Dashboard**: View transcription with highlighted fallacies, detailed explanations, and export options (PDF/JSON)

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes
- **AI Integration**: NVIDIA NIM APIs for speech-to-text and text analysis
- **Deployment**: Vercel

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - `NVIDIA_API_KEY`: Your NVIDIA NIM API key
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- `src/app/`: Next.js App Router pages and API routes
- `src/components/`: Reusable UI components
- `src/lib/`: Utility functions

## Deployment

Deploy to Vercel with the following environment variables:
- `NVIDIA_API_KEY`

## Future Enhancements

- Real-time analysis for live ads
- Interactive fallacy distribution visualization
- Multilingual support
