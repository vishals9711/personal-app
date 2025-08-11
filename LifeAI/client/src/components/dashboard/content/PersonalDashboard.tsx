import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, Target, Calendar, Users } from 'lucide-react'

export function PersonalDashboard() {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-8 w-8 text-pink-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Personal Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your wellness and life management center
          </p>
        </div>

        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-500" />
              Today's Wellness Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Personal wellness content coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}