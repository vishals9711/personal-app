import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useMode } from '@/contexts/ModeContext'
import { useConversation } from '@/contexts/ConversationContext'
import { useNavigation } from '@/contexts/NavigationContext'
import {
  Home,
  Calendar,
  CheckSquare,
  Target,
  Users,
  Code,
  FileText,
  GitBranch,
  Sun,
  Moon,
  MessageCircle,
  Clock
} from 'lucide-react'

export function LeftNavigation() {
  const { mode, toggleMode } = useMode()
  const { messages } = useConversation()
  const { activeItem, setActiveItem } = useNavigation()

  const personalNavItems = [
    { id: 'morning-checkin', label: 'Morning Check-in', icon: Sun, badge: 'New' },
    { id: 'habits', label: 'Habits', icon: Target },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'social', label: 'Social', icon: Users },
  ]

  const workNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badge: 'Active' },
    { id: 'wakatime', label: 'Wakatime Stats', icon: Clock },
    { id: 'scratchpad', label: 'Scratchpad', icon: FileText },
    { id: 'repositories', label: 'Repositories', icon: GitBranch },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  ]

  const navItems = mode === 'personal' ? personalNavItems : workNavItems

  console.log('LeftNavigation rendered with mode:', mode)

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          LifeOS
        </h1>

        {/* Mode Toggle */}
        <div className="flex items-center justify-between mt-4 p-3 rounded-xl bg-white/20 dark:bg-slate-800/20 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4" />
            <span className="text-sm font-medium">Personal</span>
          </div>
          <Switch
            checked={mode === 'work'}
            onCheckedChange={toggleMode}
            className="data-[state=checked]:bg-blue-600"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Work</span>
            <Code className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeItem === item.id ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-12 ${
                  activeItem === item.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'hover:bg-white/20 dark:hover:bg-slate-800/20'
                }`}
                onClick={() => setActiveItem(item.id)}
              >
                <Icon className="h-5 w-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            )
          })}
        </nav>
      </div>

      <Separator className="bg-white/10" />

      {/* Conversation Feed */}
      <div className="flex-1 p-4">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="h-5 w-5 text-blue-500" />
          <h3 className="font-semibold">Conversation</h3>
        </div>

        <ScrollArea className="h-64">
          <div className="space-y-3">
            {messages.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Start a conversation with your AI assistant
              </p>
            ) : (
              messages.slice(-10).map((message) => (
                <div
                  key={message.id}
                  className={`p-3 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-blue-500/20 ml-4'
                      : 'bg-purple-500/20 mr-4'
                  }`}
                >
                  <p className="font-medium text-xs mb-1">
                    {message.type === 'user' ? 'You' : 'AI Assistant'}
                  </p>
                  <p>{message.content}</p>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}