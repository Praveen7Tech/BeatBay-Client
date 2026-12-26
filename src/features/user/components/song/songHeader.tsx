import { SongActionsMenu } from "@/core/components/action-menu/SongActionMenu";
import { formatTime } from "@/core/utils/formatTime";
import { Play, Heart, Pause } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/core/store/store";
import { RoomGuard } from "@/core/components/tooltTip/roomguard";

interface SongHeaderProps {
  title: string;
  coverImageUrl: string;
  duration: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  isLiked: boolean;
  onLike: () => void;
  showAction?: boolean;
  addToPlaylist: (songId: string, playlistId: string) => void;
  songId: string;
  streams: number
}

export const SongHeader = ({
  title,
  coverImageUrl,
  duration,
  isPlaying,
  onPlayPause,
  onLike,
  isLiked,
  showAction,
  songId,
  addToPlaylist,streams
}: SongHeaderProps) => {
  const room = useSelector((state: RootState) => state.privateRoom);
  const isRoomActive = room.isActive;

  return (
    <div className="flex flex-col @xl:flex-row gap-8 items-center bg-linear-to-b from-spotify-red to-bg-black p-4 @lg:p-8">
      {/* Song Cover */}
      <div className="shrink-0">
        <img
          src={coverImageUrl}
          alt={title}
          className="size-52 @xl:size-64 rounded-lg shadow-2xl object-cover"
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mt-6">

          {/* Play Button */}
          <RoomGuard >
            <button
              onClick={onPlayPause}
              className="w-14 h-14 rounded-full bg-[#1DB954] hover:bg-spotify-green hover:scale-105 transition-all flex items-center justify-center shadow-lg"
              style={{
                border: "none",
                cursor: isRoomActive ? "not-allowed" : "pointer",
              }}
            >
              {isPlaying ? (
                <Pause className="h-6 w-6 fill-black text-black" />
              ) : (
                <Play className="h-6 w-6 fill-black text-black ml-1" />
              )}
            </button>
          </RoomGuard>

          {/* Like Button */}
          <button
            onClick={onLike}
            className="w-14 h-14 rounded-full border-2 border-[#535353] hover:border-white transition-all flex items-center justify-center"
            style={{ background: "transparent", cursor: "pointer" }}
          >
            <Heart
              className={`h-6 w-6 transition-colors ${
                isLiked
                  ? "fill-[#fa0909] text-[#fa0707]"
                  : "text-spotify-secondary hover:text-white"
              }`}
            />
          </button>

          <div
            className="w-14 h-14 rounded-full transition-all flex items-center justify-center border-2 border-[#535353] hover:border-white"
          >
            {showAction && (
              <SongActionsMenu
                songId={songId}
                onAddToPlaylist={addToPlaylist}
                isHeader={true}
              />
            )}
          </div>
        </div>
      </div>

      {/* Song Info */}
      <div className="min-w-0 flex-1 @xl:pt-12">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-5 rounded-sm bg-[#282828] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="white">
              <circle cx="8" cy="8" r="6" />
            </svg>
          </div>
          <span className="text-sm text-white uppercase tracking-wider font-medium">
            Song
          </span>
        </div>

        <h1 className="text-3xl @lg:text-5xl @4xl:text-7xl wrap-anywhere font-bold mb-6 text-white leading-tight">
          {title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 text-sm mb-6">
          <span className="text-white">{streams} streams</span>
          <span className="text-spotify-secondary">•</span>
          <span className="text-spotify-secondary">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};
