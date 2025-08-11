import api from './api'

// Description: Send message to AI assistant
// Endpoint: POST /api/conversation/message
// Request: { message: string, mode: string }
// Response: { message: string, suggestions?: string[] }
export const sendMessage = (message: string, mode: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = {
        personal: [
          "That sounds like a great plan! I've added it to your priorities for today.",
          "I understand. Let me help you organize that better.",
          "Great choice! Your wellness journey is important.",
          "I've noted that down. Would you like me to set a reminder?"
        ],
        work: [
          "Excellent! I've updated your work dashboard with this information.",
          "That's a solid approach. I'll help you track the progress.",
          "Good thinking! Let me add this to your development tasks.",
          "I've logged this decision. Your productivity is looking great today!"
        ]
      }
      
      const modeResponses = responses[mode as keyof typeof responses] || responses.personal
      const randomResponse = modeResponses[Math.floor(Math.random() * modeResponses.length)]
      
      resolve({
        message: randomResponse,
        suggestions: ["Tell me more", "Add to calendar", "Set reminder"]
      })
    }, 1000)
  })
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/conversation/message', { message, mode })
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message)
  // }
}