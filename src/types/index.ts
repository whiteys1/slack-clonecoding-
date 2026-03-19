export interface User {
  id: string
  name: string
  avatar: string
  status: string
  isOnline: boolean
}

export type ChannelType = 'public' | 'private' | 'dm'

export interface Channel {
  id: string
  name: string
  type: ChannelType
  members: User[]
  unreadCount: number
}

export interface Reaction {
  emoji: string
  count: number
  userIds: string[]
}

export interface Message {
  id: string
  content: string
  author: User
  channelId: string
  timestamp: Date
  edited: boolean
  reactions: Reaction[]
}
