import { create } from 'zustand'
import { Message } from '../types'
import { MESSAGES_BY_CHANNEL, CURRENT_USER } from '../mocks'

interface MessageState {
  messagesByChannel: Record<string, Message[]>
  sendMessage: (channelId: string, content: string) => void
}

export const useMessageStore = create<MessageState>((set) => ({
  messagesByChannel: MESSAGES_BY_CHANNEL,

  sendMessage: (channelId, content) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      content,
      author: CURRENT_USER,
      channelId,
      timestamp: new Date(),
      edited: false,
      reactions: [],
    }
    set((state) => ({
      messagesByChannel: {
        ...state.messagesByChannel,
        [channelId]: [...(state.messagesByChannel[channelId] ?? []), newMessage],
      },
    }))
  },
}))
