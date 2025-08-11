import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getRepositories } from '@/api/repositories'
import { GitBranch, Star, GitCommit, Clock, ExternalLink, Plus } from 'lucide-react'

interface Repository {
  id: string
  name: string
  description?: string
  language: string
  stars: number
  lastCommit: string
  status: 'active' | 'archived' | 'private'
  url: string
}

interface RepositoriesData {
  repositories: Repository[]
  stats: {
    totalRepos: number
    activeRepos: number
    totalStars: number
    recentCommits: number
  }
}

export function Repositories() {
  const [reposData, setReposData] = useState<RepositoriesData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRepositories = async () => {
      try {
        console.log('Loading repositories...')
        const data = await getRepositories()
        setReposData(data)
      } catch (error) {
        console.error('Failed to load repositories:', error)
      } finally {
        setLoading(false)
      }
    }

    loadRepositories()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-200'
      case 'archived': return 'bg-gray-100 text-gray-700 border-gray-200'
      case 'private': return 'bg-blue-100 text-blue-700 border-blue-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      'TypeScript': 'bg-blue-100 text-blue-700 border-blue-200',
      'JavaScript': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Python': 'bg-green-100 text-green-700 border-green-200',
      'React': 'bg-cyan-100 text-cyan-700 border-cyan-200',
      'Node.js': 'bg-green-100 text-green-700 border-green-200'
    }
    return colors[language] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!reposData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load repositories</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GitBranch className="h-8 w-8 text-purple-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Repositories
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your development projects and contributions
          </p>
        </div>

        {/* Stats Overview */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Repository Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-purple-50/50 dark:bg-purple-900/20">
                <p className="text-2xl font-bold text-purple-600">{reposData.stats.totalRepos}</p>
                <p className="text-xs text-muted-foreground">Total Repos</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                <p className="text-2xl font-bold text-green-600">{reposData.stats.activeRepos}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-yellow-50/50 dark:bg-yellow-900/20">
                <p className="text-2xl font-bold text-yellow-600">{reposData.stats.totalStars}</p>
                <p className="text-xs text-muted-foreground">Total Stars</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                <p className="text-2xl font-bold text-blue-600">{reposData.stats.recentCommits}</p>
                <p className="text-xs text-muted-foreground">Recent Commits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Repository List */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Your Repositories</CardTitle>
              <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
                <Plus className="h-4 w-4 mr-2" />
                New Repository
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {reposData.repositories.map((repo) => (
              <div key={repo.id} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-lg">{repo.name}</h4>
                      <Badge variant="outline" className={getStatusColor(repo.status)}>
                        {repo.status}
                      </Badge>
                      <Badge variant="outline" className={getLanguageColor(repo.language)}>
                        {repo.language}
                      </Badge>
                    </div>
                    {repo.description && (
                      <p className="text-sm text-muted-foreground mb-3">{repo.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        {repo.stars}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {repo.lastCommit}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <GitCommit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}