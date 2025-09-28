'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface Fallacy {
  type: string
  confidence: number
  explanation: string
  snippet: string
}

interface FallacyExplanationCardProps {
  fallacy: Fallacy
}

export function FallacyExplanationCard({ fallacy }: FallacyExplanationCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{fallacy.type}</CardTitle>
          <Badge variant="secondary">
            {Math.round(fallacy.confidence * 100)}% confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Explanation</h4>
          <p className="text-sm text-muted-foreground">{fallacy.explanation}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Snippet from Transcription</h4>
          <blockquote className="border-l-4 border-primary pl-4 italic text-sm">
            &ldquo;{fallacy.snippet}&rdquo;
          </blockquote>
        </div>
      </CardContent>
    </Card>
  )
}
