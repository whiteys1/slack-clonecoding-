import { useEffect, useRef } from 'react'
import { Message } from '../../types'
import MessageItem from './MessageItem'
import DateDivider from './DateDivider'

interface MessageListProps {
  messages: Message[]
}

const GROUPING_THRESHOLD_MS = 5 * 60 * 1000 // 5분 이내 연속 메시지는 그룹핑

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  // 새 메시지 도착 시 자동 스크롤
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  // 채널 최초 진입 시 맨 아래로
  useEffect(() => {
    bottomRef.current?.scrollIntoView()
  }, [])

  return (
    <div className="flex-1 overflow-y-auto py-2">
      {messages.map((message, index) => {
        const prev = messages[index - 1]

        const showDateDivider = !prev || !isSameDay(prev.timestamp, message.timestamp)

        const isGrouped =
          !showDateDivider &&
          !!prev &&
          prev.author.id === message.author.id &&
          message.timestamp.getTime() - prev.timestamp.getTime() < GROUPING_THRESHOLD_MS

        return (
          <div key={message.id}>
            {showDateDivider && <DateDivider date={message.timestamp} />}
            <MessageItem message={message} isGrouped={isGrouped} />
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}

export default MessageList
