import { Slider } from "@/components/ui/slider";
import { useRoomContext } from "@/core/context/useRoomContext";
import { RootState } from "@/core/store/store";
import { formatTime } from "@/core/utils/formatTime";
import { Play, Pause, SkipBack, SkipForward, Music } from "lucide-react";
import { useSelector } from "react-redux";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const NowPlaying = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const room = useSelector((state: RootState) => state.privateRoom);

  const songData = room.songData;
  const isHost = user?.id === room.hostId;
  const isGuest = !isHost;

  const {
    isPlaying,
    handlePlayPause,
    skipNext,
    skipPrev,
    currentTime,
    duration,
    seek,
    userSync,
    syncPlayback
  } = useRoomContext();

  return (
    <div className="grid items-center gap-5 rounded-2xl border border-white/10 bg-linear-to-br from-[#1a4d2e] via-[#152c21] to-[#121212] p-5 @lg:grid-cols-[8rem_minmax(0,1fr)] @lg:gap-x-6 @2xl:grid-cols-[11rem_minmax(0,1fr)] @2xl:p-6">
      
      {/* Header */}
      <div className="contents">
        <div className="mx-auto grid aspect-square w-36 place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/30 shadow-xl @lg:row-span-3 @lg:w-full">
          {songData?.image ? (
            <img src={songData.image} className="w-full h-full object-cover" alt={songData.title} />
          ) : (
            <Music className="size-12 text-[#00d084]" />
          )}
        </div>

        <div className="min-w-0 text-center @lg:text-left">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#00d084]">Now playing</p>
          <h2 className="truncate text-xl font-bold tracking-tight text-white @2xl:text-2xl">
            {songData?.title || "No song playing"}
          </h2>
          <p className="text-zinc-300 text-sm font-medium mt-1 truncate">
            {songData?.artist || (songData ? "Unknown Artist" : "Add a song to the queue to get started")}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex min-w-0 flex-col gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={isGuest ? "cursor-not-allowed" : ""}>
              <Slider
                value={[currentTime]}
                max={duration || 0}
                step={1}
                onValueChange={([value]) => {
                  if (!isGuest) seek(value);
                }}
                className="w-full bg-transparent [&_[data-slot=slider-track]]:bg-white/20 [&_[data-slot=slider-range]]:bg-[#00d084] [&_[data-slot=slider-thumb]]:border-[#00d084] [&_[data-slot=slider-thumb]]:bg-[#00d084]"
              />
            </div>
          </TooltipTrigger>

          {isGuest && (
            <TooltipContent side="top">
              Host controls playback
            </TooltipContent>
          )}
        </Tooltip>

        <div className="flex justify-between text-xs tabular-nums text-zinc-300">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(Number(duration))}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={`flex items-center justify-center gap-8 ${
                isGuest ? "cursor-not-allowed opacity-80" : ""
              }`}
            >
              <button
                aria-label="Previous song"
                onClick={isHost ? skipPrev : undefined}
                className="transition-colors text-white/70 hover:text-white"
              >
                <SkipBack size={24} fill="currentColor" />
              </button>

              <button
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={isHost ? handlePlayPause : undefined}
                className="size-12 rounded-full bg-[#00d084] hover:scale-105 transition-transform flex items-center justify-center shadow-lg shadow-black/20"
              >
                {isPlaying ? (
                  <Pause className="text-black fill-black" size={24} />
                ) : (
                  <Play className="text-black fill-black ml-1" size={24} />
                )}
              </button>

              <button
                aria-label="Next song"
                onClick={isHost ? skipNext : undefined}
                className="transition-colors text-white/70 hover:text-white"
              >
                <SkipForward size={24} fill="currentColor" />
              </button>
            </div>
          </TooltipTrigger>

          {isGuest && (
            <TooltipContent side="top">
              Host controls playback
            </TooltipContent>
          )}
        </Tooltip>

        {/* Sync Button */}
        {userSync && isGuest && (
          <button
            className="w-full py-2.5 text-sm font-bold bg-[#00d084] hover:brightness-110 text-black rounded-full transition-all shadow-lg active:scale-95"
            onClick={syncPlayback}
          >
            Tap to sync playback
          </button>
        )}
      </div>
    </div>
  );
};

export default NowPlaying;