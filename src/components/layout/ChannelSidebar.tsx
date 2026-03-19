import { useState } from 'react'
import { MOCK_CHANNELS } from '../../mocks'
import ChannelItem from '../channel/ChannelItem'
import DMItem from '../channel/DMItem'

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-3 h-3 transition-transform ${open ? 'rotate-90' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}

function SectionHeader({
  label,
  open,
  onToggle,
}: {
  label: string
  open: boolean
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-1.5 px-4 py-1.5 text-white/60 hover:text-white transition-colors"
    >
      <ChevronIcon open={open} />
      <span className="text-sm font-semibold">{label}</span>
    </button>
  )
}

function ChannelSidebar() {
  const [channelsOpen, setChannelsOpen] = useState(true)
  const [dmsOpen, setDmsOpen] = useState(true)

  const publicChannels = MOCK_CHANNELS.filter((c) => c.type !== 'dm')
  const dmChannels = MOCK_CHANNELS.filter((c) => c.type === 'dm')

  return (
    <aside className="flex flex-col w-[260px] h-full bg-[#3F0E40] shrink-0">
      {/* 워크스페이스 헤더 */}
      <div className="flex items-center justify-between px-4 h-[49px] border-b border-white/10 shrink-0">
        <span className="text-white font-bold text-[15px] truncate">Slack Clone</span>
        <svg
          className="w-4 h-4 text-white/60 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* 채널 목록 */}
      <div className="flex-1 overflow-y-auto py-3 space-y-1">
        {/* Channels 섹션 */}
        <div>
          <SectionHeader
            label="Channels"
            open={channelsOpen}
            onToggle={() => setChannelsOpen((v) => !v)}
          />
          {channelsOpen && (
            <div className="mt-0.5">
              {publicChannels.map((channel) => (
                <ChannelItem key={channel.id} channel={channel} />
              ))}
            </div>
          )}
        </div>

        {/* Direct Messages 섹션 */}
        <div className="pt-2">
          <SectionHeader
            label="Direct Messages"
            open={dmsOpen}
            onToggle={() => setDmsOpen((v) => !v)}
          />
          {dmsOpen && (
            <div className="mt-0.5">
              {dmChannels.map((channel) => (
                <DMItem key={channel.id} channel={channel} />
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

export default ChannelSidebar
