import { NextRequest, NextResponse } from 'next/server'
import { AssemblyAI } from "assemblyai";
import OpenAI from 'openai';

interface Fallacy {
  type: string
  confidence: number
  explanation: string
  snippet: string
}

interface AnalysisResult {
  transcription: string
  fallacies: Fallacy[]
}

// Replace with AssemblyAI transcription
async function transcribeAudio(file: File): Promise<string> {
  const client = new AssemblyAI({
    apiKey: process.env.ASSEMBLYAI_API_KEY as string, // Assert as string to fix undefined type
  });

  // Upload the file to AssemblyAI (since it requires a URL or uploaded file)
  const audioUrl = await client.files.upload(file); // Returns the upload URL as a string

  const params = {
    audio: audioUrl,
    speech_model: "universal" as any,
  };

  const transcript = await client.transcripts.transcribe(params);

  if (transcript.status !== 'completed') {
    throw new Error(`Transcription failed: ${transcript.status}`);
  }

  if (!transcript.text) {
    throw new Error('No transcription text available');
  }

  return transcript.text;
}

// Replace with actual NVIDIA NIM API calls
async function detectFallacies(transcription: string): Promise<Fallacy[]> {
  const openai = new OpenAI({
    apiKey: process.env.NVIDIA_NIM_API_KEY,
    baseURL: process.env.NVIDIA_NIM_BASE_URL,
  });

  const completion = await openai.chat.completions.create({
    model: 'deepseek-ai/deepseek-v3.1',
    messages: [
      {
        role: 'user',
        content: `Analyze the following advertisement transcription for logical fallacies. Respond with a JSON array of objects, each containing: type (string), confidence (number 0-1), explanation (string), snippet (string from the text). Only return the JSON array, no other text.\n\nTranscription: ${transcription}`
      }
    ],
    temperature: 0.2,
    top_p: 0.7,
    max_tokens: 1000,
  });

  const content = completion.choices[0].message.content;

  if (!content) {
    throw new Error('No content in fallacy detection response');
  }

  try {
    const fallacies = JSON.parse(content);
    return fallacies;
  } catch (e) {
    throw new Error('Failed to parse fallacy response as JSON');
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type and size
    const allowedTypes = ['video/mp4', 'audio/mpeg', 'audio/mp3']
    const maxSize = 200 * 1024 * 1024 // 200MB

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type' }, { status: 400 })
    }

    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File too large' }, { status: 400 })
    }

    // Step 1: Transcribe the audio/video
    const transcription = await transcribeAudio(file)

    // Step 2: Detect fallacies
    const fallacies = await detectFallacies(transcription)

    const result: AnalysisResult = {
      transcription,
      fallacies
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
  }
}
