import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getCalendarEvents } from '@/api/calendar'
import { Calendar as CalendarIcon, Clock, MapPin, Plus, Video } from 'lucide-react'

interface CalendarEvent {
  id: string
  title: string
  time: string
  duration: string
  location?: string
  type: 'meeting' | 'personal' | 'work' | 'health'
  attendees?: number
}

interface CalendarData {
  todayEvents: CalendarEvent[]
  upcomingEvents: CalendarEvent[]
}

export function Calendar() {
  const [calendarData, setCalendarData] = useState<CalendarData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCalendar = async () => {
      try {
        console.log('Loading calendar...')
        const data = await getCalendarEvents()
        setCalendarData(data)
      } catch (error) {
        console.error('Failed to load calendar:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCalendar()
  }, [])

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'personal': return 'bg-green-100 text-green-700 border-green-200'
      case 'work': return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'health': return 'bg-orange-100 text-orange-700 border-orange-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!calendarData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load calendar</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CalendarIcon className="h-8 w-8 text-blue-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Calendar
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your schedule at a glance
          </p>
        </div>

        {/* Today's Events */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-green-500" />
                Today's Events
              </CardTitle>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                <Plus className="h-4 w-4 mr-2" />
                Add Event
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {calendarData.todayEvents.map((event) => (
              <div key={event.id} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-16 text-sm font-medium text-center p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        {event.time}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.duration}</p>
                      </div>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground ml-19">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    )}
                    {event.attendees && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground ml-19 mt-1">
                        <Video className="h-4 w-4" />
                        {event.attendees} attendees
                      </div>
                    )}
                  </div>
                  <Badge variant="outline" className={getEventTypeColor(event.type)}>
                    {event.type}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-purple-500" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {calendarData.upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/40 dark:hover:bg-slate-700/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 text-xs font-medium text-center p-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {event.time}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.duration}</p>
                  </div>
                </div>
                <Badge variant="outline" className={`text-xs ${getEventTypeColor(event.type)}`}>
                  {event.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}