import { useChannelStore } from '../../stores/channelStore'
import { useMessageStore } from '../../stores/messageStore'
import { MOCK_CHANNELS } from '../../mocks'
import MessageList from '../chat/MessageList'
import MessageInput from '../chat/MessageInput'

function HashIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path strokeLinecap="round" d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M12 17v4m0-4l-4-4m4 4l4-4M12 3v10m0 0l-3-3m3 3l3-3" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" />
      <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
    </svg>
  )
}

function ChatArea() {
  const activeChannelId = useChannelStore((s) => s.activeChannelId)
  const messagesByChannel = useMessageStore((s) => s.messagesByChannel)

  const channel = MOCK_CHANNELS.find((c) => c.id === activeChannelId)
  const messages = messagesByChannel[activeChannelId] ?? []

  if (!channel) return null

  const isDM = channel.type === 'dm'

  return (
    <main className="flex flex-col flex-1 h-full bg-white overflow-hidden">
      {/* 채널 헤더 */}
      <header className="flex items-center justify-between px-6 h-[49px] border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-2">
          {isDM ? <PersonIcon /> : channel.type === 'private' ? <LockIcon /> : <HashIcon />}
          <span className="font-bold text-gray-900 text-[15px]">{channel.name}</span>
          {!isDM && (
            <span className="text-xs text-gray-400 ml-1">{channel.members.length}명</span>
          )}
        </div>
        <div className="flex items-center gap-1 text-gray-500">
          <button className="p-1.5 rounded hover:bg-gray-100 transition-colors" title="핀">
            <PinIcon />
          </button>
          <button className="p-1.5 rounded hover:bg-gray-100 transition-colors" title="검색">
            <SearchIcon />
          </button>
        </div>
      </header>

      {/* 메시지 리스트 */}
      <MessageList key={activeChannelId} messages={messages} />

      {/* 입력창 */}
      <MessageInput channelId={activeChannelId} channelName={channel.name} />
    </main>
  )
}

export default ChatArea
