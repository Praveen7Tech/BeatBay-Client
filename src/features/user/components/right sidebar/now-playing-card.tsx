"use client"

import { useSelector } from "react-redux"
import type { RootState } from "@/core/store/store"
import { usePlayer } from "@/core/context/AudioProvider"
import { ChartNoAxesColumn, Music } from "lucide-react"
import { Link } from "react-router-dom"

export default function NowPlayingCard() {
  const { currentSong } = usePlayer()

  const room = useSelector((state: RootState) => state.privateRoom)
  const displayData = room.isActive ? room.songData : currentSong

  if (!displayData) return null
  const coverImage = room.isActive ? room.songData?.image : currentSong?.coverImageUrl
  const artistName = room.isActive
    ? room.songData?.artist
    : currentSong?.artist?.name || currentSong?.artistName

  return (
    <section className="shrink-0 border-b border-[#2a2a2a] p-4">
      <h2 className="text-base font-bold mb-3 flex items-center gap-2">
        {room.isActive ? "Private room" : "Now Playing"}
        <ChartNoAxesColumn className="h-5 w-5 text-green-500 animate-pulse"/>
      </h2>
      <div className="bg-linear-to-br from-[#2a2a2a] to-[#1a1a1a] rounded-lg overflow-hidden border border-[#3a3a3a]">
        {/* FIX: Check displayData.id instead of currentSong?._id */}
        {displayData.id && (
          <Link to={room.isActive ? "/private-room" : `/song/${displayData.id}`} className="flex items-center gap-3 p-2 [@media(min-height:950px)]:block [@media(min-height:950px)]:p-0">
            <div className="size-16 shrink-0 rounded-md [@media(min-height:950px)]:size-auto [@media(min-height:950px)]:aspect-square bg-linear-to-br from-green-400 to-emerald-600 relative overflow-hidden flex items-center justify-center">
              {coverImage ? (
                <img
                  src={coverImage}
                  alt="Now Playing"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none"
                  }}
                />
              ) : (
                <Music className="text-white/60 size-8" />
              )}
            </div>

            <div className="min-w-0 pr-2 [@media(min-height:950px)]:p-3">
              <h3 className="font-bold text-md mb-1 truncate">
                {displayData.title ?? "No song playing"}
              </h3>
              <p className="text-xs text-gray-400 truncate">
                {artistName ?? "Unknown Artist"}
              </p>
            </div>
          </Link>
        )}
      </div>
    </section>
  )
}
