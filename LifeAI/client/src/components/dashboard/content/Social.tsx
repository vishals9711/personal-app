import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getSocialData } from '@/api/social'
import { Users, MessageCircle, Calendar, Phone, Mail, Plus } from 'lucide-react'

interface Contact {
  id: string
  name: string
  avatar?: string
  lastContact: string
  relationship: string
  status: 'active' | 'away' | 'offline'
}

interface SocialEvent {
  id: string
  title: string
  date: string
  attendees: number
  type: 'birthday' | 'meeting' | 'social' | 'family'
}

interface SocialData {
  recentContacts: Contact[]
  upcomingEvents: SocialEvent[]
  stats: {
    totalContacts: number
    recentInteractions: number
    upcomingEvents: number
  }
}

export function Social() {
  const [socialData, setSocialData] = useState<SocialData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSocial = async () => {
      try {
        console.log('Loading social data...')
        const data = await getSocialData()
        setSocialData(data)
      } catch (error) {
        console.error('Failed to load social data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadSocial()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'birthday': return 'bg-pink-100 text-pink-700 border-pink-200'
      case 'meeting': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'social': return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'family': return 'bg-green-100 text-green-700 border-green-200'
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

  if (!socialData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load social data</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="h-8 w-8 text-purple-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Social Connections
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Stay connected with the people who matter
          </p>
        </div>

        {/* Stats Overview */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Social Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-purple-50/50 dark:bg-purple-900/20">
                <p className="text-3xl font-bold text-purple-600">{socialData.stats.totalContacts}</p>
                <p className="text-sm text-muted-foreground">Total Contacts</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                <p className="text-3xl font-bold text-blue-600">{socialData.stats.recentInteractions}</p>
                <p className="text-sm text-muted-foreground">Recent Interactions</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                <p className="text-3xl font-bold text-green-600">{socialData.stats.upcomingEvents}</p>
                <p className="text-sm text-muted-foreground">Upcoming Events</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-500" />
                Recent Contacts
              </CardTitle>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                <Plus className="h-4 w-4 mr-2" />
                Add Contact
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {socialData.recentContacts.map((contact) => (
              <div key={contact.id} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(contact.status)}`}></div>
                    </div>
                    <div>
                      <h4 className="font-semibold">{contact.name}</h4>
                      <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                      <p className="text-xs text-muted-foreground">Last contact: {contact.lastContact}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Social Events */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-green-500" />
              Upcoming Social Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {socialData.upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/40 dark:hover:bg-slate-700/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 text-xs font-medium text-center p-2 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {event.date}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.attendees} attendees</p>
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