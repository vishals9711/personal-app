import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { getMorningBrief } from '@/api/dashboard'
import { Sun, Calendar, Mail, Target, Play, Edit, Check, Plus, ChevronDown, ChevronUp } from 'lucide-react'

interface MorningBriefData {
  greeting: string
  priorities: string[]
  emails: Array<{ sender: string; subject: string; priority: 'high' | 'medium' | 'low' }>
  calendarEvents: Array<{ time: string; title: string; location?: string }>
}

export function MorningCheckin() {
  const [briefData, setBriefData] = useState<MorningBriefData | null>(null)
  const [loading, setLoading] = useState(true)
  const [openCards, setOpenCards] = useState<Set<string>>(new Set(['priorities', 'emails', 'calendar']))

  useEffect(() => {
    const loadMorningBrief = async () => {
      try {
        console.log('Loading morning brief...')
        const data = await getMorningBrief()
        setBriefData(data)
      } catch (error) {
        console.error('Failed to load morning brief:', error)
      } finally {
        setLoading(false)
      }
    }

    loadMorningBrief()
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

  if (!briefData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load morning brief</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Greeting Header */}
        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sun className="h-8 w-8 text-yellow-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              {briefData.greeting}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Here's your personalized brief for today
          </p>
        </div>

        {/* AI Priorities */}
        <Collapsible open={openCards.has('priorities')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    Today's AI-Generated Priorities
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('priorities')
                    }}
                  >
                    {openCards.has('priorities') ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                {briefData.priorities.map((priority, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                        {index + 1}
                      </Badge>
                      <span className="font-medium">{priority}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="default" className="bg-green-500 hover:bg-green-600">
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 pt-2">
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                    <Play className="h-4 w-4 mr-2" />
                    Start Focus Timer
                  </Button>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Priority
                  </Button>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Email Summary */}
        <Collapsible open={openCards.has('emails')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-green-500" />
                    Top Email Summaries
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('emails')
                    }}
                  >
                    {openCards.has('emails') ? (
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
                <div className="space-y-3">
                  {briefData.emails.map((email, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/40 dark:hover:bg-slate-700/40 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            variant={email.priority === 'high' ? 'destructive' : email.priority === 'medium' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {email.priority}
                          </Badge>
                          <span className="font-medium text-sm">{email.sender}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{email.subject}</p>
                      </div>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Calendar Timeline */}
        <Collapsible open={openCards.has('calendar')}>
          <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-white/20 dark:hover:bg-slate-700/20 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-purple-500" />
                    Today's Schedule
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCard('calendar')
                    }}
                  >
                    {openCards.has('calendar') ? (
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
                  {briefData.calendarEvents.map((event, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-16 text-sm font-medium text-center p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                        {event.time}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{event.title}</p>
                        {event.location && (
                          <p className="text-sm text-muted-foreground">{event.location}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Quick Actions */}
        <div className="flex justify-center gap-4 py-6">
          <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
            Accept All
          </Button>
          <Button size="lg" variant="outline">
            Customize
          </Button>
          <Button size="lg" variant="outline">
            Save Log
          </Button>
        </div>
      </div>
    </div>
  )
}