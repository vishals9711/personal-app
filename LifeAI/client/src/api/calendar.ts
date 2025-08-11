import api from './api'

// Description: Get calendar events
// Endpoint: GET /api/calendar/events
// Request: {}
// Response: { todayEvents: Array<{id: string, title: string, time: string, duration: string, location?: string, type: string, attendees?: number}>, upcomingEvents: Array<{id: string, title: string, time: string, duration: string, location?: string, type: string, attendees?: number}> }
export const getCalendarEvents = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        todayEvents: [
          { id: '1', title: 'Morning Workout', time: '7:00', duration: '1 hour', type: 'health' },
          { id: '2', title: 'Team Standup', time: '9:00', duration: '30 min', location: 'Zoom', type: 'meeting', attendees: 8 },
          { id: '3', title: 'Client Review Meeting', time: '11:30', duration: '1.5 hours', location: 'Conference Room A', type: 'work', attendees: 5 },
          { id: '4', title: 'Lunch with Sarah', time: '13:00', duration: '1 hour', location: 'Downtown Cafe', type: 'personal' },
          { id: '5', title: 'Code Review Session', time: '15:00', duration: '45 min', type: 'work', attendees: 3 },
          { id: '6', title: 'Grocery Shopping', time: '18:00', duration: '45 min', type: 'personal' }
        ],
        upcomingEvents: [
          { id: '7', title: 'Doctor Appointment', time: 'Tomorrow 10:00', duration: '30 min', type: 'health' },
          { id: '8', title: 'Project Planning', time: 'Tomorrow 14:00', duration: '2 hours', type: 'work', attendees: 6 },
          { id: '9', title: 'Movie Night', time: 'Friday 19:00', duration: '3 hours', type: 'personal' },
          { id: '10', title: 'Weekend Hiking', time: 'Saturday 8:00', duration: '4 hours', type: 'personal' }
        ]
      })
    }, 500)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/calendar/events')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}