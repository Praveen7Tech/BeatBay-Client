import RoomHeader from "../../components/private-room/Room-header"; 
import NowPlaying from "../../components/private-room/Now-Playing"; 
import SongQueue from "../../components/private-room/Song-Queue"; 
import RoomMembers from "../../components/private-room/Room-members"; 
import { PlaylistSearchSection } from "../../components/playlist/searchSection";
import { useSelector } from "react-redux";
import { RootState } from "@/core/store/store";
import { useState } from "react";
import { useSearchSongs } from "@/core/hooks/playList/usePlayList";
import { TooltipProvider } from "@/components/ui/tooltip";
import EmptyRoom from "../../components/private-room/emptyRoom";
import { useRoomActions } from "@/core/hooks/private-room/actions/useRoomActions";

const PrivateRoomPage = () => {

  const room = useSelector((state: RootState) => state.privateRoom);
 
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: searchSongs, isFetching } = useSearchSongs(searchQuery);

  /* ---------- SOCKET LISTENERS AND ACTIONS---------- */
  //usePrivateRoomListners()
  const {addSongToRoom, reoveSongFromRoom, removeGuestFromRoom, leaveRoom} = useRoomActions()

  if (!room.isActive) return <EmptyRoom/>

  return (
    <div className="@container min-h-full bg-[#0f0f0f] text-white">
      <RoomHeader leaveRoom={leaveRoom} />
      <TooltipProvider>
        <div className="mx-auto max-w-6xl space-y-5 px-4 pb-6 @lg:px-6">
          <NowPlaying />
          <div className="grid items-start gap-5 @3xl:grid-cols-[minmax(0,1.45fr)_minmax(15rem,1fr)]">
            <SongQueue
              queue={room.queue}
              onAddSong={() => setIsSearchOpen(true)}
              onRemoveSong={reoveSongFromRoom}
            >
              <PlaylistSearchSection
                heading="Add to queue"
                songs={searchSongs!}
                isOpen={isSearchOpen}
                onClose={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                onSearch={setSearchQuery}
                addSong={(songId) => {
                  const selectedSong = searchSongs?.find((s )=> s.id === songId);
                  if (selectedSong) addSongToRoom(selectedSong);
                }}
                isSearching={isFetching}
              />
            </SongQueue>
            <RoomMembers removeUser={removeGuestFromRoom} />
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
};

export default PrivateRoomPage;
