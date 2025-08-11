import api from './api'

// Description: Get personal widgets data
// Endpoint: GET /api/widgets/personal
// Request: {}
// Response: { calendar: Array<{time: string, title: string}>, todos: Array<{id: string, text: string, completed: boolean}>, habits: Array<{name: string, streak: number, completed: boolean}>, weather: {temp: number, condition: string, suggestion: string} }
export const getPersonalWidgets = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        calendar: [
          { time: "9:00", title: "Morning workout" },
          { time: "10:30", title: "Grocery shopping" },
          { time: "14:00", title: "Doctor appointment" },
          { time: "18:00", title: "Dinner with friends" }
        ],
        todos: [
          { id: "1", text: "Buy groceries", completed: false },
          { id: "2", text: "Call mom", completed: true },
          { id: "3", text: "Read 30 pages", completed: false },
          { id: "4", text: "Meditate 10 min", completed: true }
        ],
        habits: [
          { name: "Morning run", streak: 7, completed: true },
          { name: "Read daily", streak: 12, completed: false },
          { name: "Meditate", streak: 5, completed: true },
          { name: "Drink water", streak: 3, completed: false }
        ],
        weather: {
          temp: 22,
          condition: "Partly cloudy",
          suggestion: "Light jacket recommended"
        }
      })
    }, 500)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/widgets/personal')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}

// Description: Get work widgets data
// Endpoint: GET /api/widgets/work
// Request: {}
// Response: { wakatime: {hours: number, languages: Array<{name: string, percentage: number}>}, tasks: Array<{id: string, text: string, priority: string}>, focusTimer: {isActive: boolean, timeRemaining: number}, recentLogs: Array<{time: string, content: string}> }
export const getWorkWidgets = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        wakatime: {
          hours: 6.5,
          languages: [
            { name: "TypeScript", percentage: 45 },
            { name: "React", percentage: 30 },
            { name: "Python", percentage: 25 }
          ]
        },
        tasks: [
          { id: "1", text: "Fix authentication bug", priority: "high" },
          { id: "2", text: "Update documentation", priority: "medium" },
          { id: "3", text: "Code review PR #123", priority: "high" },
          { id: "4", text: "Refactor API endpoints", priority: "low" }
        ],
        focusTimer: {
          isActive: false,
          timeRemaining: 0
        },
        recentLogs: [
          { time: "2h ago", content: "Implemented dashboard layout" },
          { time: "4h ago", content: "Fixed responsive design issues" },
          { time: "1d ago", content: "Added authentication flow" }
        ]
      })
    }, 500)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/widgets/work')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}