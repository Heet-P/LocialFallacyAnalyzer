'use client'

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, FileAudio, FileVideo } from 'lucide-react'

interface UploadFormProps {
  onFileSelect: (file: File | null) => void
  isAnalyzing: boolean
}

export function UploadForm({ onFileSelect, isAnalyzing }: UploadFormProps) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (validateFile(file)) {
        setSelectedFile(file)
        onFileSelect(file)
      }
    }
  }, [onFileSelect])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (validateFile(file)) {
        setSelectedFile(file)
        onFileSelect(file)
      }
    }
  }

  const validateFile = (file: File): boolean => {
    const allowedTypes = ['video/mp4', 'audio/mpeg', 'audio/mp3']
    const maxSize = 200 * 1024 * 1024 // 200MB

    if (!allowedTypes.includes(file.type)) {
      alert('Please select a valid MP4 video or MP3 audio file.')
      return false
    }

    if (file.size > maxSize) {
      alert('File size must be less than 200MB.')
      return false
    }

    return true
  }

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('video/')) return <FileVideo className="w-8 h-8" />
    if (file.type.startsWith('audio/')) return <FileAudio className="w-8 h-8" />
    return <Upload className="w-8 h-8" />
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Upload Advertisement File</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive ? 'border-primary bg-primary/10' : 'border-muted-foreground/25'
          } ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {selectedFile ? (
            <div className="flex flex-col items-center space-y-4">
              {getFileIcon(selectedFile)}
              <div>
                <p className="font-medium">{selectedFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
              <Button
                onClick={() => {
                  setSelectedFile(null)
                  onFileSelect(null)
                }}
                variant="outline"
                size="sm"
              >
                Remove
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-4">
              <Upload className="w-12 h-12 text-muted-foreground" />
              <div>
                <p className="font-medium">Drag and drop your file here</p>
                <p className="text-sm text-muted-foreground">or click to browse</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Supports MP4 video and MP3 audio files up to 200MB
                </p>
              </div>
              <input
                type="file"
                accept=".mp4,.mp3,audio/*,video/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                disabled={isAnalyzing}
              />
              <Button asChild>
                <label htmlFor="file-upload" className="cursor-pointer">
                  Choose File
                </label>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
