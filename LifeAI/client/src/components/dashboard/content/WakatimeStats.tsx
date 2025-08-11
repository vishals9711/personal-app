import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { getWakatimeStats } from '@/api/wakatime'
import { Clock, Code, Calendar, TrendingUp, Monitor } from 'lucide-react'

interface WakatimeData {
  todayStats: {
    totalTime: string
    languages: Array<{ name: string; time: string; percentage: number }>
    projects: Array<{ name: string; time: string; percentage: number }>
  }
  weeklyStats: {
    totalTime: string
    dailyAverage: string
    bestDay: { day: string; time: string }
    languages: Array<{ name: string; time: string; percentage: number }>
  }
  monthlyGoals: {
    target: string
    current: string
    percentage: number
  }
}

export function WakatimeStats() {
  const [wakatimeData, setWakatimeData] = useState<WakatimeData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadWakatimeStats = async () => {
      try {
        console.log('Loading Wakatime stats...')
        const data = await getWakatimeStats()
        setWakatimeData(data)
      } catch (error) {
        console.error('Failed to load Wakatime stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadWakatimeStats()
  }, [])

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!wakatimeData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load Wakatime stats</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="h-8 w-8 text-green-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              Wakatime Statistics
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your coding activity and productivity insights
          </p>
        </div>

        {/* Today's Stats */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5 text-blue-500" />
              Today's Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600">{wakatimeData.todayStats.totalTime}</p>
              <p className="text-muted-foreground">Total coding time today</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Languages
                </h4>
                <div className="space-y-3">
                  {wakatimeData.todayStats.languages.map((lang, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{lang.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{lang.time}</span>
                          <Badge variant="outline" className="text-xs">
                            {lang.percentage}%
                          </Badge>
                        </div>
                      </div>
                      <Progress value={lang.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Projects
                </h4>
                <div className="space-y-3">
                  {wakatimeData.todayStats.projects.map((project, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{project.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{project.time}</span>
                          <Badge variant="outline" className="text-xs">
                            {project.percentage}%
                          </Badge>
                        </div>
                      </div>
                      <Progress value={project.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Stats */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              Weekly Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-purple-50/50 dark:bg-purple-900/20">
                <p className="text-2xl font-bold text-purple-600">{wakatimeData.weeklyStats.totalTime}</p>
                <p className="text-sm text-muted-foreground">Total This Week</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                <p className="text-2xl font-bold text-blue-600">{wakatimeData.weeklyStats.dailyAverage}</p>
                <p className="text-sm text-muted-foreground">Daily Average</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                <p className="text-2xl font-bold text-green-600">{wakatimeData.weeklyStats.bestDay.time}</p>
                <p className="text-sm text-muted-foreground">Best Day ({wakatimeData.weeklyStats.bestDay.day})</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Weekly Language Breakdown</h4>
              <div className="space-y-3">
                {wakatimeData.weeklyStats.languages.map((lang, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{lang.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{lang.time}</span>
                        <Badge variant="outline" className="text-xs">
                          {lang.percentage}%
                        </Badge>
                      </div>
                    </div>
                    <Progress value={lang.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Goals */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-orange-500" />
              Monthly Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Coding Time Goal</span>
                <span className="text-sm text-muted-foreground">
                  {wakatimeData.monthlyGoals.current} / {wakatimeData.monthlyGoals.target}
                </span>
              </div>
              <Progress value={wakatimeData.monthlyGoals.percentage} className="h-3" />
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">{wakatimeData.monthlyGoals.percentage}%</p>
                <p className="text-sm text-muted-foreground">of monthly goal completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}