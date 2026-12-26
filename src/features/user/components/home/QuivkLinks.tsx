import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import { Music, Disc, Users, UserCheck, Heart, ListMusic, Mic2, Crown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const links = [
  { title: "Songs", icon: Music, color: "#ea0707", path: "/showall?type=songs" },
  { title: "Albums", icon: Disc, color: "#8b5cf6", path: "/showall?type=albums" },
  { title: "Followers", icon: Users, color: "#ec4899", path: "/connections/followers", action: "follow" },
  { title: "Following", icon: UserCheck, color: "#f59e0b", path: "/connections/following", action: "follow" },
  { title: "Favourites", icon: Heart, color: "#ef4444", path: "/liked-songs", action: "like" },
  { title: "Playlists", icon: ListMusic, color: "#1DB954", path: "/playlists", action: "playlist" },
  { title: "Premium", icon: Crown, color: "#3b82f6", path: "/premium/details", action: "account" },
  { title: "Private Room", icon: Mic2, color: "#14b8a6", path: "/private-room", action: "room" },
] as const;

const QuickLinks = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const prompt = useGuestPrompt();
  const navigate = useNavigate();

  const bgGradient = hovered !== null
    ? `linear-gradient(180deg, ${links[hovered].color}40 0%, #0D0D0D 100%)`
    : "linear-gradient(180deg, #214738 0%, #0D0D0D 100%)";

  return (
    <div
      className="@container rounded-xl transition-all duration-500 ease-in-out"
      style={{ background: bgGradient }}
    >
      <div className="grid grid-cols-1 @min-[18rem]:grid-cols-2 @2xl:grid-cols-4 gap-2 p-3 @lg:p-6">
        {links.map((link, i) => (
          <button
            key={link.title}
            onClick={() => {
              if (prompt && "action" in link) return prompt(link.action);
              navigate(link.path);
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="flex items-center gap-2 @lg:gap-3 bg-white/10 hover:bg-white/20 rounded-md overflow-hidden pr-2 transition-colors text-left h-11 @lg:h-14 cursor-pointer"
          >
            <span className="grid h-full aspect-square shrink-0 place-items-center shadow-lg bg-linear-to-br from-white/15 to-black/45" style={{ backgroundColor: link.color }}>
              <link.icon size={22} className="text-white" />
            </span>
            <span className="text-white text-xs @sm:text-sm font-bold leading-tight">{link.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;
