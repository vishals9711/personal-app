import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { getTasks } from '@/api/tasks'
import { CheckSquare, Plus, Filter, Calendar, Flag } from 'lucide-react'

interface Task {
  id: string
  title: string
  description?: string
  priority: 'high' | 'medium' | 'low'
  status: 'todo' | 'in-progress' | 'completed'
  dueDate?: string
  project?: string
  completed: boolean
}

interface TasksData {
  tasks: Task[]
  stats: {
    total: number
    completed: number
    overdue: number
    dueToday: number
  }
}

export function Tasks() {
  const [tasksData, setTasksData] = useState<TasksData | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'todo' | 'completed'>('all')

  useEffect(() => {
    const loadTasks = async () => {
      try {
        console.log('Loading tasks...')
        const data = await getTasks()
        setTasksData(data)
      } catch (error) {
        console.error('Failed to load tasks:', error)
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200'
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'todo': return 'bg-gray-100 text-gray-700 border-gray-200'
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

  if (!tasksData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load tasks</p>
      </div>
    )
  }

  const filteredTasks = tasksData.tasks.filter(task => {
    if (filter === 'all') return true
    if (filter === 'completed') return task.completed
    if (filter === 'todo') return !task.completed
    return true
  })

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CheckSquare className="h-8 w-8 text-blue-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Tasks
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Stay organized and productive
          </p>
        </div>

        {/* Stats Overview */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                <p className="text-2xl font-bold text-blue-600">{tasksData.stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Tasks</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                <p className="text-2xl font-bold text-green-600">{tasksData.stats.completed}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-orange-50/50 dark:bg-orange-900/20">
                <p className="text-2xl font-bold text-orange-600">{tasksData.stats.dueToday}</p>
                <p className="text-xs text-muted-foreground">Due Today</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-red-50/50 dark:bg-red-900/20">
                <p className="text-2xl font-bold text-red-600">{tasksData.stats.overdue}</p>
                <p className="text-xs text-muted-foreground">Overdue</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{Math.round((tasksData.stats.completed / tasksData.stats.total) * 100)}%</span>
              </div>
              <Progress value={(tasksData.stats.completed / tasksData.stats.total) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Task List */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Task List</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setFilter('all')} className={filter === 'all' ? 'bg-blue-100' : ''}>
                  All
                </Button>
                <Button variant="outline" size="sm" onClick={() => setFilter('todo')} className={filter === 'todo' ? 'bg-blue-100' : ''}>
                  Todo
                </Button>
                <Button variant="outline" size="sm" onClick={() => setFilter('completed')} className={filter === 'completed' ? 'bg-blue-100' : ''}>
                  Completed
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredTasks.map((task) => (
              <div key={task.id} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors">
                <div className="flex items-start gap-3">
                  <Checkbox checked={task.completed} className="h-5 w-5 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`font-semibold ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </h4>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={getPriorityColor(task.priority)}>
                          <Flag className="h-3 w-3 mr-1" />
                          {task.priority}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(task.status)}>
                          {task.status}
                        </Badge>
                      </div>
                    </div>
                    {task.description && (
                      <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {task.project && (
                        <span className="flex items-center gap-1">
                          <CheckSquare className="h-3 w-3" />
                          {task.project}
                        </span>
                      )}
                      {task.dueDate && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {task.dueDate}
                        </span>
                      )}
                    </div>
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