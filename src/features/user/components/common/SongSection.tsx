import type { SongResponseData } from "@/features/user/utils/api.types";
import { SongTable } from "@/core/components/song/SongTable";
import { useAddSongToPlaylist } from "@/core/hooks/playList/usePlayList";

export function SongsSection({ songs }: { songs: SongResponseData[] }) {
  const addSongMutation = useAddSongToPlaylist();
  const handleAddToPlaylist = (songId: string,playlistId: string) => {
    addSongMutation.mutate({ playlistId ,songId });
  };
  return (
    <div className="py-8">
      <SongTable title="Popular Songs" songs={songs} showAction onAddToPlaylist={handleAddToPlaylist}/>
    </div>
  );
}
