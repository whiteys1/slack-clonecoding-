import { Channel } from '../../types'
import { CURRENT_USER } from '../../mocks'
import { useChannelStore } from '../../stores/channelStore'

interface DMItemProps {
  channel: Channel
}

function DMItem({ channel }: DMItemProps) {
  const { activeChannelId, setActiveChannelId } = useChannelStore()
  const isActive = activeChannelId === channel.id
  const hasUnread = channel.unreadCount > 0

  const partner = channel.members.find((m) => m.id !== CURRENT_USER.id) ?? channel.members[0]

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
      {/* 아바타 + 온라인 표시 */}
      <div className="relative shrink-0">
        <img
          src={partner.avatar}
          alt={partner.name}
          className="w-5 h-5 rounded-sm bg-white/20"
        />
        <span
          className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#3F0E40]
            ${partner.isOnline ? 'bg-green-400' : 'bg-gray-500'}`}
        />
      </div>

      <span className={`text-sm truncate flex-1 ${hasUnread && !isActive ? 'font-bold text-white' : 'font-normal'}`}>
        {partner.name}
      </span>

      {hasUnread && !isActive && (
        <span className="shrink-0 bg-white text-[#3F0E40] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
          {channel.unreadCount}
        </span>
      )}
    </button>
  )
}

export default DMItem
