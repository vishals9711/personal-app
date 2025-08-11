import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { getHabits } from '@/api/habits'
import { Target, Flame, Calendar, Plus, TrendingUp } from 'lucide-react'

interface Habit {
  id: string
  name: string
  streak: number
  completed: boolean
  weeklyProgress: number
  category: string
}

interface HabitsData {
  habits: Habit[]
  weeklyStats: {
    totalCompleted: number
    totalHabits: number
    longestStreak: number
  }
}

export function Habits() {
  const [habitsData, setHabitsData] = useState<HabitsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadHabits = async () => {
      try {
        console.log('Loading habits...')
        const data = await getHabits()
        setHabitsData(data)
      } catch (error) {
        console.error('Failed to load habits:', error)
      } finally {
        setLoading(false)
      }
    }

    loadHabits()
  }, [])

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!habitsData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">Failed to load habits</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Target className="h-8 w-8 text-green-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              Habit Tracker
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Build consistency, one day at a time
          </p>
        </div>

        {/* Weekly Stats */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              Weekly Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-green-50/50 dark:bg-green-900/20">
                <p className="text-3xl font-bold text-green-600">{habitsData.weeklyStats.totalCompleted}</p>
                <p className="text-sm text-muted-foreground">Completed This Week</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                <p className="text-3xl font-bold text-blue-600">{Math.round((habitsData.weeklyStats.totalCompleted / habitsData.weeklyStats.totalHabits) * 100)}%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-orange-50/50 dark:bg-orange-900/20">
                <p className="text-3xl font-bold text-orange-600">{habitsData.weeklyStats.longestStreak}</p>
                <p className="text-sm text-muted-foreground">Longest Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Habits List */}
        <Card className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-purple-500" />
                Today's Habits
              </CardTitle>
              <Button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
                <Plus className="h-4 w-4 mr-2" />
                Add Habit
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {habitsData.habits.map((habit) => (
              <div key={habit.id} className="p-4 rounded-lg bg-white/40 dark:bg-slate-700/40 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Checkbox checked={habit.completed} className="h-5 w-5" />
                    <div>
                      <h4 className="font-semibold">{habit.name}</h4>
                      <Badge variant="outline" className="text-xs mt-1">
                        {habit.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="font-bold text-orange-600">{habit.streak}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Weekly Progress</span>
                    <span>{habit.weeklyProgress}%</span>
                  </div>
                  <Progress value={habit.weeklyProgress} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}