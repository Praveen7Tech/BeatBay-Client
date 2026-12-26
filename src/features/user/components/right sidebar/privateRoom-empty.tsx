import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import { ChevronRight, Users } from "lucide-react";
import { Link } from "react-router-dom";

const PrivateRoomsEmpty = () => {
  const prompt = useGuestPrompt();
  return (
  <Link
    to="/private-room"
    onClick={prompt ? (event) => { event.preventDefault(); prompt("room"); } : undefined}
    className="group order-last flex shrink-0 items-center gap-3 border-t border-[#2a2a2a] px-5 py-4 text-sm font-semibold transition-colors hover:bg-[#1a1a1a]"
  >
    <Users size={18} className="text-[#1DB954]" />
    Start a private room
    <ChevronRight size={16} className="ml-auto text-zinc-400 group-hover:text-white" />
  </Link>
  );
};

export default PrivateRoomsEmpty;
