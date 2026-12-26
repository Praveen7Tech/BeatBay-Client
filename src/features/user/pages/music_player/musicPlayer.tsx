import { Music, Pause, Play, SkipBack, SkipForward, Repeat1, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { formatTime } from "@/core/utils/formatTime";
import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import { useContext } from "react";
import { MusicPlayerContext } from "@/core/context/usePlayer";
import { useSelector } from "react-redux";
import { RootState } from "@/core/store/store";
import { cn } from "@/lib/utils";
import { notifyPlaybackLocked, playbackLockMessage } from "@/core/utils/playbackLock";
import { RoomPlayerContext } from "@/core/context/useRoomContext";

export const MusicPlayer = () => {
  const prompt = useGuestPrompt();
  const player = useContext(MusicPlayerContext);
  const {
    currentSong,
    currentTime = 0,
    duration = 0,
    isPlaying,
    playPause,
    volume = 50,
    setVolume,
    seekTime,
    skipForward,
    skipBackward,
    isRepeating,
    toggleRepeat,
  } = player ?? {};

  const room = useSelector((state: RootState) => state.privateRoom);
  const roomPlayer = useContext(RoomPlayerContext);

  const hasSong = !!currentSong;
  const isBlocked = !!roomPlayer && room.isActive && !prompt;
  const shouldDisableControls = isBlocked || (!prompt && !hasSong);
  const playing = isBlocked ? roomPlayer.isPlaying : isPlaying;

  const coverImage = isBlocked ? room.songData?.image : currentSong?.coverImageUrl;
  const title = isBlocked ? room.songData?.title || "Private room" : currentSong?.title || "No song playing";
  const subtitle = isBlocked ? "Private room · Personal playback locked" : currentSong?.artist?.name || "Choose a track to start";
  const elapsed = isBlocked ? roomPlayer.currentTime : currentTime;
  const length = isBlocked ? roomPlayer.duration : duration;
  const progress = length ? (elapsed / length) * 100 : 0;

  // handle volume and volume controll based on the room state
  const volumeValue = isBlocked ? roomPlayer.volume : volume;
  const setVolumeValue = isBlocked ? roomPlayer.setVolume : setVolume;

  const message = isBlocked
    ? playbackLockMessage
    : "No song playing";

  return (
    <div className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] lg:bottom-0 inset-x-0 bg-black px-3 lg:px-6 py-0.5 sm:py-2 lg:py-3 z-50 h-24 lg:h-25">
      <div className="max-w-screen-2xl mx-auto grid max-sm:grid-rows-[2rem_1rem_2.75rem] sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] items-center gap-x-2 lg:gap-x-4 h-full">

        {/* LEFT */}
        <div className="flex items-center gap-2 lg:gap-4 min-w-0">
          <div className="size-7 sm:size-10 lg:size-14 rounded bg-[#282828] flex items-center justify-center overflow-hidden shrink-0">
            {coverImage ? (
              <img src={coverImage} className="w-full h-full object-cover" alt="" />
            ) : (
              <Music className="w-6 h-6 text-[#535353]" />
            )}
          </div>

          <div className="overflow-hidden max-sm:flex max-sm:items-baseline max-sm:gap-2">
            <p className="text-sm font-bold text-white truncate">
              {title}
            </p>
            <p className="text-xs text-[#a7a7a7] truncate">
              {subtitle}
            </p>
          </div>
        </div>

        {/* CENTER */}
        <div className="contents sm:flex sm:flex-col items-center gap-2 min-w-0">

          {/* Controls */}
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  "grid grid-cols-5 gap-2 justify-self-center max-sm:row-start-3 [&>button]:grid [&>button]:place-items-center [&>button]:size-11 [&>button]:rounded-full [&>button]:transition [&>button]:focus-visible:outline-2 [&>button]:focus-visible:outline-white",
                  shouldDisableControls
                    ? "opacity-60 cursor-not-allowed [&>button]:cursor-not-allowed"
                    : "[&>button]:cursor-pointer [&>button]:active:scale-95"
                )}
                onClick={(e) => {
                  if (prompt) return prompt("play");
                  if (shouldDisableControls) e.preventDefault();
                  if (isBlocked) notifyPlaybackLocked();
                }}
              >
                <button aria-label="Previous song" aria-disabled={shouldDisableControls}
                  className="col-start-2 text-white/80 hover:text-white hover:bg-white/10"
                  onClick={!shouldDisableControls ? skipBackward : undefined}>
                  <SkipBack size={20} fill="currentColor" />
                </button>

                <button
                  aria-label={playing ? "Pause" : "Play"}
                  aria-disabled={shouldDisableControls}
                  onClick={!shouldDisableControls ? playPause : undefined}
                  className="bg-spotify-green text-black aria-[disabled=false]:hover:brightness-110"
                >
                  {playing ? (
                    <Pause size={20} fill="currentColor" />
                  ) : (
                    <Play size={20} fill="currentColor" className="translate-x-px" />
                  )}
                </button>

                <button aria-label="Next song" aria-disabled={shouldDisableControls}
                  className="text-white/80 hover:text-white hover:bg-white/10"
                  onClick={!shouldDisableControls ? skipForward : undefined}>
                  <SkipForward size={20} fill="currentColor" />
                </button>

                <button aria-label="Repeat" aria-pressed={isRepeating} aria-disabled={shouldDisableControls}
                  className="text-[#a7a7a7] hover:bg-white/10 hover:text-white aria-pressed:text-spotify-green"
                  onClick={!shouldDisableControls ? toggleRepeat : undefined}>
                  <Repeat1 size={19} />
                </button>
              </div>
            </TooltipTrigger>

            {shouldDisableControls && (
              <TooltipContent side="top">
                <p>{message}</p>
              </TooltipContent>
            )}
          </Tooltip>

          {/* Seek Bar */}
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  "flex items-center gap-2 w-full max-sm:row-start-2 tabular-nums",
                  shouldDisableControls && "opacity-60 cursor-not-allowed"
                )}
              >
                <span className="text-[11px] text-[#a7a7a7] w-10 text-right">
                  {formatTime(elapsed)}
                </span>

                <Slider
                  disabled={!hasSong || isBlocked}
                  aria-label="Playback position"
                  value={[progress]}
                  onValueChange={(v) => {
                    if (!shouldDisableControls && seekTime) {
                      seekTime((v[0] / 100) * duration);
                    }
                  }}
                  max={100}
                  step={0.1}
                  className="w-full"
                />

                <span className="text-[11px] text-[#a7a7a7] w-10">
                  {formatTime(length)}
                </span>
              </div>
            </TooltipTrigger>

            {shouldDisableControls && (
              <TooltipContent side="top">
                <p>{message}</p>
              </TooltipContent>
            )}
          </Tooltip>
        </div>

        {/* RIGHT */}
        <div className="hidden sm:flex items-center gap-2 min-w-0 justify-end">
          <Volume2 size={20} className="text-[#a7a7a7]" />
          <Slider
            disabled={!!prompt}
            aria-label="Volume"
            value={[volumeValue]}
            onValueChange={(v) => setVolumeValue?.(v[0])}
            max={100}
            step={1}
            className="max-w-25 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
