"use client"
import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import PrivateRoomsEmpty from "./privateRoom-empty"
import NowPlayingCard from "./now-playing-card"
import PrivateRoomCard from "./PrivateRoomCrad"
import FriendsActivityCard from "./friends-activity"

export default function RightPanel() {
  const prompt = useGuestPrompt()
  return (
    <aside className="hidden h-full w-80 flex-col overflow-y-auto rounded-xl border border-[#2a2a2a] bg-spotify-dark xl:flex">
      {prompt ? <PrivateRoomsEmpty /> : <><NowPlayingCard /><PrivateRoomCard /></>}
      <section className="min-h-32 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#3e3e3e_transparent]">
        {prompt ? (
          <div className="p-5">
            <h2 className="text-sm font-bold uppercase tracking-widest text-spotify-secondary">Friends Activity</h2>
            <p className="my-4 text-sm text-zinc-400">Follow friends to see what they’re listening to and invite them to a private room.</p>
            <button className="rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:bg-zinc-200" onClick={() => prompt("follow")}>Find friends</button>
          </div>
        ) : <FriendsActivityCard />}
      </section>
    </aside>
  )
}
