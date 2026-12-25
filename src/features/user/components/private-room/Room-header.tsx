import { ArrowLeft, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RoomHeaderProps {
  leaveRoom: () => void
}

const RoomHeader = ({leaveRoom} : RoomHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-10 bg-[#0f0f0f]/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center gap-3 p-4 @lg:p-6">
        <button
          aria-label="Go back"
          onClick={() => navigate(-1)}
          className="cursor-pointer rounded-full bg-white/5 p-2 hover:bg-white/10 transition"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-lg font-bold tracking-tight @lg:text-2xl">Private Room</h1>
          <div className="flex items-center gap-1.5 rounded-full bg-[#00d084]/10 px-2.5 py-1 text-xs font-semibold text-[#00d084]">
            <span className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse" />
            Live
          </div>
        </div>

        <button onClick={leaveRoom}  className="ml-auto flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/10">
            <LogOut size={14} /> Leave
        </button>
      </div>
    </div>
  );
};

export default RoomHeader;
