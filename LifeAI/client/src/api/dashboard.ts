import api from './api'

// Description: Get morning brief data for personal dashboard
// Endpoint: GET /api/dashboard/morning-brief
// Request: {}
// Response: { greeting: string, priorities: string[], emails: Array<{sender: string, subject: string, priority: string}>, calendarEvents: Array<{time: string, title: string, location?: string}> }
export const getMorningBrief = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        greeting: "Good morning, Alex! 🌅",
        priorities: [
          "Complete the LifeOS MVP frontend implementation",
          "Review and respond to client emails",
          "30-minute workout session"
        ],
        emails: [
          { sender: "Sarah Johnson", subject: "Project Update - Q4 Deliverables", priority: "high" },
          { sender: "GitHub", subject: "Weekly digest for your repositories", priority: "medium" },
          { sender: "LinkedIn", subject: "You have 3 new connection requests", priority: "low" },
          { sender: "Team Lead", subject: "Sprint planning meeting tomorrow", priority: "high" },
          { sender: "Newsletter", subject: "Latest tech trends and insights", priority: "low" }
        ],
        calendarEvents: [
          { time: "9:00", title: "Daily Standup", location: "Zoom" },
          { time: "11:30", title: "Client Review Meeting", location: "Conference Room A" },
          { time: "14:00", title: "Code Review Session" },
          { time: "16:30", title: "Team Retrospective", location: "Zoom" }
        ]
      })
    }, 800)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/dashboard/morning-brief')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}

// Description: Get work dashboard data
// Endpoint: GET /api/dashboard/work
// Request: {}
// Response: { codingHours: {today: number, thisWeek: number, languages: Array<{name: string, percentage: number, color: string}>}, activeProjects: Array<{name: string, progress: number, lastCommit: string}>, focusSession: {isActive: boolean, timeRemaining: number, type: string} }
export const getWorkDashboard = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        codingHours: {
          today: 6.5,
          thisWeek: 32.5,
          languages: [
            { name: "TypeScript", percentage: 45, color: "#3178c6" },
            { name: "React", percentage: 30, color: "#61dafb" },
            { name: "Python", percentage: 15, color: "#3776ab" },
            { name: "CSS", percentage: 10, color: "#1572b6" }
          ]
        },
        activeProjects: [
          { name: "LifeOS Frontend", progress: 75, lastCommit: "2 hours ago" },
          { name: "API Integration", progress: 60, lastCommit: "1 day ago" },
          { name: "Mobile App", progress: 30, lastCommit: "3 days ago" }
        ],
        focusSession: {
          isActive: false,
          timeRemaining: 0,
          type: ""
        }
      })
    }, 600)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/dashboard/work')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}