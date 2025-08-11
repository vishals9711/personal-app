import api from './api'

// Description: Get user tasks
// Endpoint: GET /api/tasks
// Request: {}
// Response: { tasks: Array<{id: string, title: string, description?: string, priority: string, status: string, dueDate?: string, project?: string, completed: boolean}>, stats: {total: number, completed: number, overdue: number, dueToday: number} }
export const getTasks = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        tasks: [
          { id: '1', title: 'Complete LifeOS MVP frontend', description: 'Implement all remaining pages and components', priority: 'high', status: 'in-progress', dueDate: 'Today', project: 'LifeOS', completed: false },
          { id: '2', title: 'Review client feedback', description: 'Go through all feedback and create action items', priority: 'high', status: 'todo', dueDate: 'Today', project: 'Client Work', completed: false },
          { id: '3', title: 'Update project documentation', description: 'Add API documentation and setup guide', priority: 'medium', status: 'todo', dueDate: 'Tomorrow', project: 'LifeOS', completed: false },
          { id: '4', title: 'Fix authentication bug', description: 'Resolve token refresh issue', priority: 'high', status: 'in-progress', dueDate: 'Today', project: 'LifeOS', completed: false },
          { id: '5', title: 'Prepare weekly report', description: 'Compile progress and metrics', priority: 'medium', status: 'todo', dueDate: 'Friday', project: 'Admin', completed: false },
          { id: '6', title: 'Code review for PR #123', description: 'Review authentication improvements', priority: 'medium', status: 'completed', dueDate: 'Yesterday', project: 'LifeOS', completed: true },
          { id: '7', title: 'Setup CI/CD pipeline', description: 'Configure automated testing and deployment', priority: 'low', status: 'todo', dueDate: 'Next Week', project: 'DevOps', completed: false },
          { id: '8', title: 'Team meeting preparation', description: 'Prepare agenda and talking points', priority: 'low', status: 'completed', dueDate: 'Yesterday', project: 'Admin', completed: true }
        ],
        stats: {
          total: 8,
          completed: 2,
          overdue: 1,
          dueToday: 3
        }
      })
    }, 700)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/tasks')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}