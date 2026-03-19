import { Channel } from '../types'
import { MOCK_USERS } from './users'

export const MOCK_CHANNELS: Channel[] = [
  {
    id: 'channel-1',
    name: '일반',
    type: 'public',
    members: MOCK_USERS,
    unreadCount: 3,
  },
  {
    id: 'channel-2',
    name: '개발',
    type: 'public',
    members: [MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[2], MOCK_USERS[5]],
    unreadCount: 0,
  },
  {
    id: 'channel-3',
    name: '디자인',
    type: 'private',
    members: [MOCK_USERS[1], MOCK_USERS[3], MOCK_USERS[4]],
    unreadCount: 7,
  },
  {
    id: 'channel-4',
    name: `${MOCK_USERS[1].name}`,
    type: 'dm',
    members: [MOCK_USERS[0], MOCK_USERS[1]],
    unreadCount: 1,
  },
  {
    id: 'channel-5',
    name: `${MOCK_USERS[3].name}`,
    type: 'dm',
    members: [MOCK_USERS[0], MOCK_USERS[3]],
    unreadCount: 0,
  },
]
