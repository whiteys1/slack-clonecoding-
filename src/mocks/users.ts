import { User } from '../types'

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: '김민준',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=minjun',
    status: '개발 중 🔥',
    isOnline: true,
  },
  {
    id: 'user-2',
    name: '이서연',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=seoyeon',
    status: '회의 중',
    isOnline: true,
  },
  {
    id: 'user-3',
    name: '박지호',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jiho',
    status: '',
    isOnline: false,
  },
  {
    id: 'user-4',
    name: '최수아',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sua',
    status: '점심 먹는 중 🍜',
    isOnline: true,
  },
  {
    id: 'user-5',
    name: '정다은',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=daeun',
    status: '',
    isOnline: false,
  },
  {
    id: 'user-6',
    name: '한승우',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=seungwoo',
    status: '재택근무',
    isOnline: true,
  },
]

// 현재 로그인한 사용자
export const CURRENT_USER = MOCK_USERS[0]
