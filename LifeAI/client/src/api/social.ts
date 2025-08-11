import api from './api'

// Description: Get social connections data
// Endpoint: GET /api/social
// Request: {}
// Response: { recentContacts: Array<{id: string, name: string, avatar?: string, lastContact: string, relationship: string, status: string}>, upcomingEvents: Array<{id: string, title: string, date: string, attendees: number, type: string}>, stats: {totalContacts: number, recentInteractions: number, upcomingEvents: number} }
export const getSocialData = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        recentContacts: [
          { id: '1', name: 'Sarah Johnson', lastContact: '2 hours ago', relationship: 'Colleague', status: 'active' },
          { id: '2', name: 'Mike Chen', lastContact: '1 day ago', relationship: 'Friend', status: 'away' },
          { id: '3', name: 'Emily Davis', lastContact: '3 days ago', relationship: 'Family', status: 'active' },
          { id: '4', name: 'Alex Rodriguez', lastContact: '1 week ago', relationship: 'Client', status: 'offline' },
          { id: '5', name: 'Lisa Wang', lastContact: '2 weeks ago', relationship: 'Friend', status: 'active' },
          { id: '6', name: 'David Brown', lastContact: '3 weeks ago', relationship: 'Colleague', status: 'away' }
        ],
        upcomingEvents: [
          { id: '1', title: "Sarah's Birthday Party", date: 'Fri 19', attendees: 15, type: 'birthday' },
          { id: '2', title: 'Team Building Event', date: 'Sat 14', attendees: 12, type: 'meeting' },
          { id: '3', title: 'Family Dinner', date: 'Sun 18', attendees: 8, type: 'family' },
          { id: '4', title: 'Coffee with Mike', date: 'Mon 10', attendees: 2, type: 'social' },
          { id: '5', title: 'Book Club Meeting', date: 'Wed 19', attendees: 6, type: 'social' }
        ],
        stats: {
          totalContacts: 47,
          recentInteractions: 12,
          upcomingEvents: 5
        }
      })
    }, 600)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/social')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}