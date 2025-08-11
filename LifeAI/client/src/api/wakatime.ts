import api from './api'

// Description: Get Wakatime coding statistics
// Endpoint: GET /api/wakatime/stats
// Request: {}
// Response: { todayStats: {totalTime: string, languages: Array<{name: string, time: string, percentage: number}>, projects: Array<{name: string, time: string, percentage: number}>}, weeklyStats: {totalTime: string, dailyAverage: string, bestDay: {day: string, time: string}, languages: Array<{name: string, time: string, percentage: number}>}, monthlyGoals: {target: string, current: string, percentage: number} }
export const getWakatimeStats = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        todayStats: {
          totalTime: '6h 32m',
          languages: [
            { name: 'TypeScript', time: '3h 45m', percentage: 57 },
            { name: 'React', time: '1h 52m', percentage: 29 },
            { name: 'CSS', time: '45m', percentage: 11 },
            { name: 'JSON', time: '10m', percentage: 3 }
          ],
          projects: [
            { name: 'LifeOS Frontend', time: '4h 20m', percentage: 66 },
            { name: 'API Integration', time: '1h 30m', percentage: 23 },
            { name: 'Documentation', time: '42m', percentage: 11 }
          ]
        },
        weeklyStats: {
          totalTime: '32h 15m',
          dailyAverage: '4h 36m',
          bestDay: { day: 'Wednesday', time: '7h 23m' },
          languages: [
            { name: 'TypeScript', time: '18h 30m', percentage: 57 },
            { name: 'React', time: '8h 45m', percentage: 27 },
            { name: 'Python', time: '3h 20m', percentage: 10 },
            { name: 'CSS', time: '1h 40m', percentage: 6 }
          ]
        },
        monthlyGoals: {
          target: '120h',
          current: '89h 30m',
          percentage: 75
        }
      })
    }, 800)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/wakatime/stats')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}