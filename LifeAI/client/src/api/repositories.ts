import api from './api'

// Description: Get user repositories
// Endpoint: GET /api/repositories
// Request: {}
// Response: { repositories: Array<{id: string, name: string, description?: string, language: string, stars: number, lastCommit: string, status: string, url: string}>, stats: {totalRepos: number, activeRepos: number, totalStars: number, recentCommits: number} }
export const getRepositories = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        repositories: [
          { id: '1', name: 'lifeos-frontend', description: 'AI-powered personal command center frontend built with React and TypeScript', language: 'TypeScript', stars: 23, lastCommit: '2 hours ago', status: 'active', url: 'https://github.com/user/lifeos-frontend' },
          { id: '2', name: 'task-manager-api', description: 'RESTful API for task management with Node.js and MongoDB', language: 'JavaScript', stars: 15, lastCommit: '1 day ago', status: 'active', url: 'https://github.com/user/task-manager-api' },
          { id: '3', name: 'habit-tracker', description: 'Simple habit tracking application with React Native', language: 'React', stars: 8, lastCommit: '3 days ago', status: 'active', url: 'https://github.com/user/habit-tracker' },
          { id: '4', name: 'data-visualization', description: 'Interactive charts and graphs using D3.js', language: 'JavaScript', stars: 31, lastCommit: '1 week ago', status: 'active', url: 'https://github.com/user/data-visualization' },
          { id: '5', name: 'ml-experiments', description: 'Machine learning experiments and models', language: 'Python', stars: 12, lastCommit: '2 weeks ago', status: 'archived', url: 'https://github.com/user/ml-experiments' },
          { id: '6', name: 'personal-website', description: 'Personal portfolio website built with Next.js', language: 'TypeScript', stars: 5, lastCommit: '1 month ago', status: 'private', url: 'https://github.com/user/personal-website' }
        ],
        stats: {
          totalRepos: 6,
          activeRepos: 4,
          totalStars: 94,
          recentCommits: 15
        }
      })
    }, 650)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/repositories')
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}