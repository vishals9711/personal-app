import api from './api'

// Description: Get user habits data
// Endpoint: GET /api/habits
// Request: {}
// Response: { habits: Array<{id: string, name: string, streak: number, completed: boolean, weeklyProgress: number, category: string}>, weeklyStats: {totalCompleted: number, totalHabits: number, longestStreak: number} }
export const getHabits = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        habits: [
          { id: '1', name: 'Morning Run', streak: 7, completed: true, weeklyProgress: 85, category: 'Fitness' },
          { id: '2', name: 'Read 30 Pages', streak: 12, completed: false, weeklyProgress: 70, category: 'Learning' },
          { id: '3', name: 'Meditate 10 min', streak: 5, completed: true, weeklyProgress: 90, category: 'Wellness' },
          { id: '4', name: 'Drink 8 Glasses Water', streak: 3, completed: false, weeklyProgress: 60, category: 'Health' },
          { id: '5', name: 'Practice Guitar', streak: 15, completed: true, weeklyProgress: 95, category: 'Hobby' },
          { id: '6', name: 'Write Journal', streak: 8, completed: false, weeklyProgress: 75, category: 'Reflection' }
        ],
        weeklyStats: {
          totalCompleted: 28,
          totalHabits: 42,
          longestStreak: 15
        }
      })
    }, 600)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/habits')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}