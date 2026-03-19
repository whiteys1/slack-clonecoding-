import { Channel } from '../../types'
import { useChannelStore } from '../../stores/channelStore'

interface ChannelItemProps {
  channel: Channel
}

function ChannelItem({ channel }: ChannelItemProps) {
  const { activeChannelId, setActiveChannelId } = useChannelStore()
  const isActive = activeChannelId === channel.id
  const hasUnread = channel.unreadCount > 0

  return (
    <button
      onClick={() => setActiveChannelId(channel.id)}
      className={`
        w-full flex items-center gap-2 px-4 py-[5px] rounded-md text-left transition-colors
        ${isActive
          ? 'bg-white/20 text-white'
          : 'text-white/70 hover:bg-white/10 hover:text-white'
        }
      `}
    >
      <span className="text-sm shrink-0 opacity-70">#</span>
      <span className={`text-sm truncate ${hasUnread && !isActive ? 'font-bold text-white' : 'font-normal'}`}>
        {channel.name}
      </span>
      {hasUnread && !isActive && (
        <span className="ml-auto shrink-0 bg-white text-[#3F0E40] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
          {channel.unreadCount}
        </span>
      )}
    </button>
  )
}

export default ChannelItem
