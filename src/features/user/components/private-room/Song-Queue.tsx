import { X, ListMusic, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SongData } from "../../slice/privateRoomSlice";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface SongQueueHeader {
  children: React.ReactNode;
  onAddSong: () => void;
  queue:SongData[];
  onRemoveSong: (songId:string) => void
}

const SongQueue = ({onAddSong, queue, onRemoveSong, children}:SongQueueHeader) => {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[#282828] bg-[#181818]">
      <div className="flex items-center justify-between gap-2 border-b border-white/5 p-4">
        <h2 className="flex items-center gap-2 font-bold">
          <ListMusic size={18} className="text-[#00d084]" />
          Up next
          <span className="text-xs font-medium text-zinc-400">{queue.length}</span>
        </h2>
        <Button onClick={onAddSong} size="sm" className="cursor-pointer rounded-full bg-[#00d084] px-3 font-bold text-black hover:bg-[#00d084]/90">
          <Plus size={16} /> Add song
        </Button>
      </div>
      {children}
      <div className="max-h-96 overflow-y-auto p-2 [scrollbar-width:thin]">
        {queue.length === 0 ? (
          <div className="flex flex-col items-center px-3 py-10 text-center">
            <ListMusic className="mb-3 size-8 text-zinc-500" />
            <p className="text-sm font-semibold">Your queue is empty</p>
            <p className="mt-1 text-xs text-zinc-400">Add a song to listen together.</p>
          </div>
        ) : (
          queue.map((song, index) => (
            <div key={song.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-[#282828]">
              <span className="w-4 text-center text-xs tabular-nums text-zinc-400">{index + 1}</span>
              <img src={song.image} alt="" className="size-11 shrink-0 rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{song.title}</p>
                <p className="truncate text-xs text-spotify-secondary">{song.artist}</p>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    aria-label={`Remove ${song.title} from queue`}
                    onClick={() => onRemoveSong(song.id)}
                    className="cursor-pointer rounded-full p-2 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <X size={16} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={6}>Remove song</TooltipContent>
              </Tooltip>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default SongQueue;
