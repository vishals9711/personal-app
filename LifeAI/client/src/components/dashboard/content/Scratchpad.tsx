import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText } from 'lucide-react'

export function Scratchpad() {
  return (
    <div className="h-full p-6">
      <Card className="h-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-500" />
            Scratchpad
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full">
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <p className="text-muted-foreground">tldraw canvas will be integrated here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}