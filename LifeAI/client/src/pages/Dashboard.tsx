import { useState, useEffect } from 'react'
import { LeftNavigation } from '@/components/dashboard/LeftNavigation'
import { CenterContent } from '@/components/dashboard/CenterContent'
import { RightWidgets } from '@/components/dashboard/RightWidgets'
import { ConversationInput } from '@/components/dashboard/ConversationInput'
import { ModeProvider } from '@/contexts/ModeContext'
import { ConversationProvider } from '@/contexts/ConversationContext'
import { NavigationProvider } from '@/contexts/NavigationContext'

export function Dashboard() {
  console.log('Dashboard component rendered')
  
  return (
    <ModeProvider>
      <ConversationProvider>
        <NavigationProvider>
          <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <div className="flex h-screen w-full">
              {/* Left Navigation */}
              <div className="w-80 border-r border-white/20 backdrop-blur-xl bg-white/10 dark:bg-slate-900/20">
                <LeftNavigation />
              </div>
              
              {/* Main Content Area */}
              <div className="flex-1 flex flex-col">
                {/* Center Content */}
                <div className="flex-1 flex">
                  <div className="flex-1">
                    <CenterContent />
                  </div>
                  
                  {/* Right Widgets */}
                  <div className="w-80 border-l border-white/20 backdrop-blur-xl bg-white/10 dark:bg-slate-900/20">
                    <RightWidgets />
                  </div>
                </div>
                
                {/* Bottom Input */}
                <div className="border-t border-white/20 backdrop-blur-xl bg-white/10 dark:bg-slate-900/20">
                  <ConversationInput />
                </div>
              </div>
            </div>
          </div>
        </NavigationProvider>
      </ConversationProvider>
    </ModeProvider>
  )
}