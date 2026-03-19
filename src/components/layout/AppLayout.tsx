import WorkspaceSidebar from './WorkspaceSidebar'
import ChannelSidebar from './ChannelSidebar'
import ChatArea from './ChatArea'

function AppLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <WorkspaceSidebar />
      <ChannelSidebar />
      <ChatArea />
    </div>
  )
}

export default AppLayout
