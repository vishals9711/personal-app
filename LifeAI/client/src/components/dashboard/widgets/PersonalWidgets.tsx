import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { getPersonalWidgets } from '@/api/widgets'
import { Calendar, CheckSquare, Target, Cloud, Clock, Pin, PinOff } from 'lucide-react'

interface PersonalWidgetsData {
  calendar: Array<{ time: string; title: string }>
  todos: Array<{ id: string; text: string; completed: boolean }>
  habits: Array<{ name: string; streak: number; completed: boolean }>
  weather: { temp: number; condition: string; suggestion: string }
}

export function PersonalWidgets() {
  const [widgetsData, setWidgetsData] = useState<PersonalWidgetsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [pinnedCards, setPinnedCards] = useState<Set<string>>(new Set())

  useEffect(() => {
    const loadWidgets = async () => {
      try {
        console.log('Loading personal widgets...')
        const data = await getPersonalWidgets()
        setWidgetsData(data)
      } catch (error) {
        console.error('Failed to load personal widgets:', error)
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
      {/* Calendar Widget */}
      <Collapsible open={isCardOpen('calendar')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('calendar')}
          onMouseLeave={() => handleCardLeave('calendar')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  Today
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('calendar')
                  }}
                >
                  {pinnedCards.has('calendar') ? (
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
              {widgetsData.calendar.slice(0, 4).map((event, index) => (
                <div key={index} className="text-xs p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                  <div className="font-medium text-blue-600">{event.time}</div>
                  <div className="text-muted-foreground truncate">{event.title}</div>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Todos Widget */}
      <Collapsible open={isCardOpen('todos')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('todos')}
          onMouseLeave={() => handleCardLeave('todos')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckSquare className="h-4 w-4 text-green-500" />
                  Tasks
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('todos')
                  }}
                >
                  {pinnedCards.has('todos') ? (
                    <Pin className="h-3 w-3 text-green-500" />
                  ) : (
                    <PinOff className="h-3 w-3 text-gray-400" />
                  )}
                </Button>
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2 pt-0">
              {widgetsData.todos.slice(0, 4).map((todo) => (
                <div key={todo.id} className="flex items-center gap-2 p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                  <Checkbox checked={todo.completed} className="h-3 w-3" />
                  <span className={`text-xs flex-1 ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {todo.text}
                  </span>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Habits Widget */}
      <Collapsible open={isCardOpen('habits')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('habits')}
          onMouseLeave={() => handleCardLeave('habits')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Target className="h-4 w-4 text-purple-500" />
                  Habits
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('habits')
                  }}
                >
                  {pinnedCards.has('habits') ? (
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
              {widgetsData.habits.slice(0, 4).map((habit, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/40 dark:bg-slate-700/40">
                  <div className="flex items-center gap-2">
                    <Checkbox checked={habit.completed} className="h-3 w-3" />
                    <span className="text-xs">{habit.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {habit.streak}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Weather Widget */}
      <Collapsible open={isCardOpen('weather')}>
        <Card 
          className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 hover:shadow-xl"
          onMouseEnter={() => handleCardHover('weather')}
          onMouseLeave={() => handleCardLeave('weather')}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-2 cursor-pointer">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Cloud className="h-4 w-4 text-orange-500" />
                  Weather
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    togglePin('weather')
                  }}
                >
                  {pinnedCards.has('weather') ? (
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
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{widgetsData.weather.temp}°</div>
                <div className="text-xs text-muted-foreground mb-2">{widgetsData.weather.condition}</div>
                <div className="text-xs p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  {widgetsData.weather.suggestion}
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  )
}