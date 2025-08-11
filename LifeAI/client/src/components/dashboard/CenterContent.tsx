import { useMode } from '@/contexts/ModeContext'
import { useNavigation } from '@/contexts/NavigationContext'
import { MorningCheckin } from './content/MorningCheckin'
import { WorkDashboard } from './content/WorkDashboard'
import { Scratchpad } from './content/Scratchpad'
import { PersonalDashboard } from './content/PersonalDashboard'
import { Habits } from './content/Habits'
import { Calendar } from './content/Calendar'
import { Tasks } from './content/Tasks'
import { Social } from './content/Social'
import { WakatimeStats } from './content/WakatimeStats'
import { Repositories } from './content/Repositories'

export function CenterContent() {
  const { mode } = useMode()
  const { activeItem } = useNavigation()

  console.log('CenterContent rendered with mode:', mode, 'activeItem:', activeItem)

  // Personal mode pages
  if (mode === 'personal') {
    switch (activeItem) {
      case 'morning-checkin':
        return <MorningCheckin />
      case 'habits':
        return <Habits />
      case 'calendar':
        return <Calendar />
      case 'tasks':
        return <Tasks />
      case 'social':
        return <Social />
      default:
        return <MorningCheckin />
    }
  }

  // Work mode pages
  if (mode === 'work') {
    switch (activeItem) {
      case 'dashboard':
        return <WorkDashboard />
      case 'wakatime':
        return <WakatimeStats />
      case 'scratchpad':
        return <Scratchpad />
      case 'repositories':
        return <Repositories />
      case 'tasks':
        return <Tasks />
      default:
        return <WorkDashboard />
    }
  }

  return <MorningCheckin />
}