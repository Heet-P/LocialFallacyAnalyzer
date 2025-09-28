'use client'

import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface AnalysisProgressProps {
  progress: number
  status: string
  isVisible: boolean
}

export function AnalysisProgress({ progress, status, isVisible }: AnalysisProgressProps) {
  if (!isVisible) return null

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Analyzing...</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={progress} className="w-full" />
        <p className="text-sm text-muted-foreground text-center">{status}</p>
      </CardContent>
    </Card>
  )
}
