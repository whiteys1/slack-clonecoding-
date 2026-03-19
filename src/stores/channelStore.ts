import { create } from 'zustand'

interface ChannelState {
  activeChannelId: string
  setActiveChannelId: (id: string) => void
}

export const useChannelStore = create<ChannelState>((set) => ({
  activeChannelId: 'channel-1',
  setActiveChannelId: (id) => set({ activeChannelId: id }),
}))
