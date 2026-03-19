import { Message } from '../../types'

interface MessageItemProps {
  message: Message
  isGrouped: boolean // 이전 메시지와 같은 유저 연속 여부
}

function formatTime(date: Date) {
  return date.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function MessageItem({ message, isGrouped }: MessageItemProps) {
  if (isGrouped) {
    return (
      <div className="group flex items-start gap-3 px-6 py-0.5 hover:bg-gray-50">
        {/* 아바타 자리 — 타임스탬프로 대체 */}
        <div className="w-9 shrink-0 flex justify-end items-center">
          <span className="text-[11px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity leading-5 mt-0.5">
            {formatTime(message.timestamp)}
          </span>
        </div>
        <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap break-words flex-1">
          {message.content}
          {message.edited && (
            <span className="text-[11px] text-gray-400 ml-1">(수정됨)</span>
          )}
        </p>
      </div>
    )
  }

  return (
    <div className="group flex items-start gap-3 px-6 pt-3 pb-0.5 hover:bg-gray-50">
      {/* 아바타 */}
      <img
        src={message.author.avatar}
        alt={message.author.name}
        className="w-9 h-9 rounded-lg shrink-0 bg-gray-200"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-gray-900">{message.author.name}</span>
          <span className="text-[11px] text-gray-400">{formatTime(message.timestamp)}</span>
        </div>
        <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
          {message.edited && (
            <span className="text-[11px] text-gray-400 ml-1">(수정됨)</span>
          )}
        </p>
      </div>
    </div>
  )
}

export default MessageItem
