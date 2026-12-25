"use client"
import NowPlayingCard from "./now-playing-card"
import PrivateRoomCard from "./PrivateRoomCrad"
import FriendsActivityCard from "./friends-activity"

export default function RightPanel() {
  return (
    <aside className="hidden h-full w-80 flex-col overflow-y-auto rounded-xl border border-[#2a2a2a] bg-spotify-dark xl:flex">
      <NowPlayingCard />
      <PrivateRoomCard />
      <section className="min-h-32 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#3e3e3e_transparent]">
        <FriendsActivityCard />
      </section>
    </aside>
  )
}
