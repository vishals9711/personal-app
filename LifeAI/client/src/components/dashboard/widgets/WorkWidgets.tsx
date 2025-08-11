import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { getWorkWidgets } from '@/api/widgets'
import { Clock, CheckSquare, Play, FileText, Pin, PinOff } from 'lucide-react'

interface WorkWidgetsData {
  wakatime: { hours: number; languages: Array<{ name: string; percentage: number }> }
  tasks: Array<{ id: string; text: string; priority: 'high' | 'medium' | 'low' }>
  focusTimer: { isActive: boolean; timeRemaining: number }
  recentLogs: Array<{ time: string; content: string }>
}

export function WorkWidgets() {
  const [widgetsData, setWidgetsData] = useState<WorkWidgetsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [pinnedCards, setPinnedCards] = useState<Set<string>>(new Set())

  useEffect(() => {
    const loadWidgets = async () => {
      try {
        console.log('Loading work widgets...')
        const data = await getWorkWidgets()
        setWidgetsData(data)
      } catch (error) {
        console.error('Failed to load work widgets:', error)
      } finally {
        setLoading(false)
      }
    }

    loadWidgets()
  }, [])

  const handleCardHover = (cardId: string) => {
    if (!pinnedCards.has(cardId)) {
      setHoveredCard(cardId)
    }
  }

  const handleCardLeave = (cardId: string) => {
    if (!pinnedCards.has(cardId)) {
      setHoveredCard(null)
    }
  }

  const togglePin = (cardId: string) => {
    const newPinnedCards = new Set(pinnedCards)
    if (pinnedCards.has(cardId)) {
      newPinnedCards.delete(cardId)
      setHoveredCard(null)
    } else {
      newPinnedCards.add(cardId)
      setHoveredCard(cardId)
    }
    setPinnedCards(newPinnedCards)
  }

  const isCardOpen = (cardId: string) => {
    return hoveredCard === cardId || pinnedCards.has(cardId)
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-3 h-full p-2">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4 flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!widgetsData) return null

  return (
    <div className="flex flex-col gap-3 h-full p-2 overflow-y-auto">
      {/* Wakatime Widget */}
      <Collapsible open={isCardOpen('wakatime')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('wakatime')}
          onMouseLeave={() => handleCardLeave('wakatime')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Clock className="h-4 w-4 text-green-500" />
                  Coding
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('wakatime')
                  }}
                >
                  {pinnedCards.has('wakatime') ? (
                    <Pin className="h-3 w-3 text-green-500" />
                  ) : (
                    <PinOff className="h-3 w-3 text-gray-400" />
                  )}
                </Button>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="text-center mb-3">
                <div className="text-3xl font-bold text-green-600">{widgetsData.wakatime.hours}h</div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
              <div className="space-y-2">
                {widgetsData.wakatime.languages.slice(0, 3).map((lang, index) => (
                  <div key={index} className="flex justify-between text-xs p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                    <span>{lang.name}</span>
                    <span className="font-medium">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Task Queue Widget */}
      <Collapsible open={isCardOpen('tasks')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('tasks')}
          onMouseLeave={() => handleCardLeave('tasks')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckSquare className="h-4 w-4 text-blue-500" />
                  Tasks
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('tasks')
                  }}
                >
                  {pinnedCards.has('tasks') ? (
                    <Pin className="h-3 w-3 text-blue-500" />
                  ) : (
                    <PinOff className="h-3 w-3 text-gray-400" />
                  )}
                </Button>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2 pt-0">
              {widgetsData.tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center justify-between p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                  <span className="text-xs truncate flex-1">{task.text}</span>
                  <Badge
                    variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}
                    className="text-xs ml-2"
                  >
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Focus Timer Widget */}
      <Collapsible open={isCardOpen('focus')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('focus')}
          onMouseLeave={() => handleCardLeave('focus')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Play className="h-4 w-4 text-orange-500" />
                  Focus
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('focus')
                  }}
                >
                  {pinnedCards.has('focus') ? (
                    <Pin className="h-3 w-3 text-orange-500" />
                  ) : (
                    <PinOff className="h-3 w-3 text-gray-400" />
                  )}
                </Button>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              {widgetsData.focusTimer.isActive ? (
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-2">
                    {Math.floor(widgetsData.focusTimer.timeRemaining / 60)}:{(widgetsData.focusTimer.timeRemaining % 60).toString().padStart(2, '0')}
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">
                    Pause
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-xs text-muted-foreground mb-2">No active session</div>
                  <Button size="sm" className="text-xs bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                    Start 25min
                  </Button>
                </div>
              )}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Recent Logs Widget */}
      <Collapsible open={isCardOpen('logs')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('logs')}
          onMouseLeave={() => handleCardLeave('logs')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <FileText className="h-4 w-4 text-purple-500" />
                  Logs
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('logs')
                  }}
                >
                  {pinnedCards.has('logs') ? (
                    <Pin className="h-3 w-3 text-purple-500" />
                  ) : (
                    <PinOff className="h-3 w-3 text-gray-400" />
                  )}
                </Button>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2 pt-0">
              {widgetsData.recentLogs.slice(0, 4).map((log, index) => (
                <div key={index} className="text-xs p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                  <div className="text-muted-foreground">{log.time}</div>
                  <div className="truncate">{log.content}</div>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  )
}