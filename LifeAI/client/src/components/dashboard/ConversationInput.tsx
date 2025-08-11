import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useConversation } from '@/contexts/ConversationContext'
import { useMode } from '@/contexts/ModeContext'
import { sendMessage } from '@/api/conversation'
import { Mic, Send, Smile } from 'lucide-react'

export function ConversationInput() {
  const [input, setInput] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { addMessage } = useConversation()
  const { mode } = useMode()

  const personalChips = ['Log meal', 'Add habit', 'Plan day', 'Set reminder']
  const workChips = ['Start focus', 'Create task', 'Log work', 'Review code']
  const quickChips = mode === 'personal' ? personalChips : workChips

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setIsLoading(true)

    try {
      console.log('Sending message:', userMessage)
      addMessage(userMessage, 'user')
      
      const response = await sendMessage(userMessage, mode)
      addMessage(response.message, 'ai')
    } catch (error) {
      console.error('Failed to send message:', error)
      addMessage('Sorry, I encountered an error. Please try again.', 'ai')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChipClick = (chip: string) => {
    setInput(chip)
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    console.log('Voice recording toggled:', !isRecording)
  }

  return (
    <div className="p-4 space-y-4">
      {/* Quick Action Chips */}
      <div className="flex flex-wrap gap-2">
        {quickChips.map((chip) => (
          <Badge
            key={chip}
            variant="outline"
            className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors"
            onClick={() => handleChipClick(chip)}
          >
            {chip}
          </Badge>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI assistant anything..."
            className="pr-12 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-0 shadow-lg"
            disabled={isLoading}
          />
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
            onClick={toggleRecording}
          >
            <Mic className={`h-4 w-4 ${isRecording ? 'text-red-500' : 'text-muted-foreground'}`} />
          </Button>
        </div>

        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>

        <Button type="button" variant="outline" size="icon">
          <Smile className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}