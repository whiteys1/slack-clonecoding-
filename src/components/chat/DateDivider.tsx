interface DateDividerProps {
  date: Date
}

function formatDividerLabel(date: Date) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 86400000)
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate())

  if (target.getTime() === today.getTime()) return '오늘'
  if (target.getTime() === yesterday.getTime()) return '어제'
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function DateDivider({ date }: DateDividerProps) {
  return (
    <div className="flex items-center gap-3 px-6 py-3">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="text-xs text-gray-500 font-medium shrink-0">
        {formatDividerLabel(date)}
      </span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  )
}

export default DateDivider
