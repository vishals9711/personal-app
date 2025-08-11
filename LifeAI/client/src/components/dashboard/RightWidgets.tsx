import { useMode } from '@/contexts/ModeContext'
import { PersonalWidgets } from './widgets/PersonalWidgets'
import { WorkWidgets } from './widgets/WorkWidgets'

export function RightWidgets() {
  const { mode } = useMode()

  console.log('RightWidgets rendered with mode:', mode)

  return (
    <div className="h-full p-4">
      {mode === 'personal' ? <PersonalWidgets /> : <WorkWidgets />}
    </div>
  )
}