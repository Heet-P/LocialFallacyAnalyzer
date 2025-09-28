'use client';

import { useState } from 'react';
import { UploadForm } from '@/components/UploadForm';
import { AnalysisProgress } from '@/components/AnalysisProgress';
import { ResultsDashboard } from '@/components/ResultsDashboard';

interface Fallacy {
  type: string;
  confidence: number;
  explanation: string;
  snippet: string;
}

interface AnalysisResult {
  transcription: string;
  fallacies: Fallacy[];
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFileSelect = (file: File | null) => {
    if (!file) {
      setSelectedFile(null);
      setResult(null);
      return;
    }

    setSelectedFile(file);
    setIsAnalyzing(true);
    setProgress(0);
    setStatus('Uploading file...');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 30) {
          setStatus('Transcribing audio...');
          return prev + 2;
        } else if (prev < 100) {
          setStatus('Analyzing for fallacies...');
          return prev + 3;
        } else {
          clearInterval(progressInterval);
          return 100;
        }
      });
    }, 200);

    fetch('/api/analyze', {
      method: 'POST',
      body: formData,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Analysis failed');
        return response.json();
      })
      .then((data: AnalysisResult) => {
        clearInterval(progressInterval);
        setResult(data);
        setProgress(100);
        setStatus('Analysis complete!');
      })
      .catch((error) => {
        console.error('Error:', error);
        clearInterval(progressInterval);
        setStatus('Analysis failed. Please try again.');
      })
      .finally(() => {
        setIsAnalyzing(false);
      });
  };

  const handleExport = (format: 'pdf' | 'json') => {
    if (!result) return;

    if (format === 'json') {
      const blob = new Blob([JSON.stringify(result, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'fallacy-analysis.json';
      a.click();
      URL.revokeObjectURL(url);
    } else {
      // For PDF, we'd need a library like jsPDF
      alert('PDF export not implemented yet. Use JSON export.');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Ad Fallacy Analyzer</h1>
          <p className="text-muted-foreground">
            Upload an advertisement video or audio file to detect logical fallacies
          </p>
        </div>

        <div className="space-y-8">
          <UploadForm
            onFileSelect={handleFileSelect}
            isAnalyzing={isAnalyzing}
          />

          <AnalysisProgress
            progress={progress}
            status={status}
            isVisible={isAnalyzing}
          />

          {result && (
            <ResultsDashboard
              result={result}
              onExport={handleExport}
            />
          )}
        </div>
      </div>
    </div>
  );
}
