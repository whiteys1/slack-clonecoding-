import { useState, useRef, KeyboardEvent } from 'react'
import { useMessageStore } from '../../stores/messageStore'

interface MessageInputProps {
  channelId: string
  channelName: string
}

function SendIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  )
}

function MessageInput({ channelId, channelName }: MessageInputProps) {
  const [value, setValue] = useState('')
  const sendMessage = useMessageStore((s) => s.sendMessage)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const submit = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    sendMessage(channelId, trimmed)
    setValue('')
    // 높이 초기화
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  // 입력에 따라 textarea 높이 자동 조절
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`
  }

  const canSend = value.trim().length > 0

  return (
    <div className="px-6 pb-6 shrink-0">
      <div className="flex items-end gap-2 border border-gray-300 rounded-lg px-4 py-3 focus-within:border-gray-400 transition-colors bg-white">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={`Message #${channelName}`}
          className="flex-1 resize-none text-sm text-gray-800 placeholder-gray-400 outline-none leading-relaxed max-h-[200px] overflow-y-auto"
        />
        <button
          onClick={submit}
          disabled={!canSend}
          className={`shrink-0 w-8 h-8 rounded flex items-center justify-center transition-colors
            ${canSend
              ? 'bg-[#007A5A] text-white hover:bg-[#006649]'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
        >
          <SendIcon />
        </button>
      </div>
      <p className="text-[11px] text-gray-400 mt-1.5 px-1">
        <kbd className="font-sans">Enter</kbd> 전송 &nbsp;·&nbsp;
        <kbd className="font-sans">Shift+Enter</kbd> 줄바꿈
      </p>
    </div>
  )
}

export default MessageInput
