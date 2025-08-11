import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { getWorkDashboard } from '@/api/dashboard'
import { Code, Clock, GitBranch, Target, Play, Pause, ChevronDown, ChevronUp } from 'lucide-react'

interface WorkDashboardData {
  codingHours: {
    today: number
    thisWeek: number
    languages: Array<{ name: string; percentage: number; color: string }>
  }
  activeProjects: Array<{ name: string; progress: number; lastCommit: string }>
  focusSession: {
    isActive: boolean
    timeRemaining: number
    type: string
  }
}

export function WorkDashboard() {
  const [dashboardData, setDashboardData] = useState<WorkDashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [openCards, setOpenCards] = useState<Set<string>>(new Set(['coding', 'projects', 'focus']))

  useEffect(() => {
    const loadWorkDashboard = async () => {
      try {
        console.log('Loading work dashboard...')
        const data = await getWorkDashboard()
        setDashboardData(data)
      } catch (error) {
        console.error('Failed to load work dashboard:', error)
      } finally {
        setLoading(false)
      }
    }

    loadWorkDashboard()
  }, [])

  const toggleCard = (cardId: string) => {
    const newOpenCards = new Set(openCards)
    if (openCards.has(cardId)) {
      newOpenCards.delete(cardId)
    } else {
      newOpenCards.add(cardId)
    }
    setOpenCards(newOpenCards)
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load work dashboard</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Code className="h-8 w-8 text-blue-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Work Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your development productivity center
          </p>
        </div>

        {/* Coding Statistics */}
        <Collapsible open={openCards.has('coding')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-green-500" />
                    Coding Activity
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('coding')
                    }}
                  >
                    {openCards.has('coding') ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                    <p className="text-3xl font-bold text-green-600">{dashboardData.codingHours.today}h</p>
                    <p className="text-sm text-muted-foreground">Today</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                    <p className="text-3xl font-bold text-blue-600">{dashboardData.codingHours.thisWeek}h</p>
                    <p className="text-sm text-muted-foreground">This Week</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Language Breakdown</h4>
                  {dashboardData.codingHours.languages.map((lang, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{lang.name}</span>
                        <span className="text-sm text-muted-foreground">{lang.percentage}%</span>
                      </div>
                      <Progress value={lang.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Active Projects */}
        <Collapsible open={openCards.has('projects')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-purple-500" />
                    Active Projects
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('projects')
                    }}
                  >
                    {openCards.has('projects') ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.activeProjects.map((project, index) => (
                    <div key={index} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold">{project.name}</h4>
                        <Badge variant="outline">{project.progress}% complete</Badge>
                      </div>
                      <Progress value={project.progress} className="mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Last commit: {project.lastCommit}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Focus Session */}
        <Collapsible open={openCards.has('focus')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-orange-500" />
                    Focus Session
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('focus')
                    }}
                  >
                    {openCards.has('focus') ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                {dashboardData.focusSession.isActive ? (
                  <div className="text-center space-y-4">
                    <div className="p-6 rounded-full bg-orange-100 dark:bg-orange-900/30 w-32 h-32 mx-auto flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-orange-600">
                          {Math.floor(dashboardData.focusSession.timeRemaining / 60)}:{(dashboardData.focusSession.timeRemaining % 60).toString().padStart(2, '0')}
                        </p>
                        <p className="text-sm text-muted-foreground">{dashboardData.focusSession.type}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="gap-2">
                      <Pause className="h-4 w-4" />
                      Pause Session
                    </Button>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <p className="text-muted-foreground">No active focus session</p>
                    <div className="flex gap-2 justify-center">
                      <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 gap-2">
                        <Play className="h-4 w-4" />
                        Start 25min Focus
                      </Button>
                      <Button variant="outline" className="gap-2">
                        <Play className="h-4 w-4" />
                        Start 90min Deep Work
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </div>
    </div>
  )
}