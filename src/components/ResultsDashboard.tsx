'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { FallacyExplanationCard } from './FallacyExplanationCard'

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

interface ResultsDashboardProps {
  result: AnalysisResult
  onExport: (format: 'pdf' | 'json') => void
}

export function ResultsDashboard({ result, onExport }: ResultsDashboardProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Analysis Results</CardTitle>
            <div className="flex gap-2">
              <Button onClick={() => onExport('pdf')} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button onClick={() => onExport('json')} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export JSON
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Transcription</h3>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm leading-relaxed">{result.transcription}</p>
              </div>
            </div>

            {result.fallacies.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">
                  Detected Fallacies ({result.fallacies.length})
                </h3>
                <div className="space-y-4">
                  {result.fallacies.map((fallacy, index) => (
                    <FallacyExplanationCard key={index} fallacy={fallacy} />
                  ))}
                </div>
              </div>
            )}

            {result.fallacies.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No logical fallacies detected in this advertisement.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
