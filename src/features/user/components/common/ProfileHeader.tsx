import { User, UserCheck, UserPlus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFollowStatus } from "@/core/hooks/follow/useFollowStatus";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/core/store/store";

interface ProfileHeaderProps {
  id: string;
  name: string;
  profilePicture?: string;
  verified?: boolean;
  followCount?: number; 
  followersCount?:number;playlist?:number;
  songCount?:number;albumCount?:number
  showFollowButton?: boolean;
  fans?: number
  role: "user" | "artist"
}

export function ProfileHeader({
  id,
  name,
  profilePicture,
  verified,playlist,
  followCount,followersCount,songCount,albumCount,fans,
  showFollowButton = true,
  role
}: ProfileHeaderProps) {
  const { isFollowing, toggleFollow } = useFollowStatus(id, role);
  const [imageError, setImageError] = useState(false);
  const currentUserId = useSelector((state:RootState)=> state.auth.user?.id)
  const isCurrentUser = currentUserId === id

  return (
    <div className="relative isolate w-full">
      {/* BG */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary/40 to-transparent" />

      {/* CONTENT */}
      <div className="w-full p-5 @lg:p-8">
        <div className="flex flex-col items-center gap-4 text-center @xl:flex-row @xl:gap-8 @xl:text-left">
          {/* IMAGE */}
          <div className="size-36 shrink-0 @xl:size-48 rounded-full overflow-hidden bg-[#2a2a2a] flex items-center justify-center shadow-2xl">
            {profilePicture && !imageError ? (
              <img
                src={profilePicture}
                alt={name}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <User className="w-24 h-24 text-white/60" />
            )}
          </div>

          {/* INFO */}
          <div className="min-w-0 mb-4">
            {verified && (
              <p className="text-sm font-medium mb-2">✔ Verified</p>
            )}
            <h1 className="text-3xl @lg:text-5xl @4xl:text-7xl wrap-anywhere font-black mb-4">{name}</h1>
            <div className="flex flex-wrap justify-center @xl:justify-start gap-3">
            {role === "user" ? (
              <>
                <div>
                  <span className="text-[#00d084] font-semibold">
                    {followCount ?? 0}
                  </span>
                  <span className="font-medium ml-2">Following</span>
                </div>

                <div>
                  <span className="text-[#00d084] font-semibold">
                    {followersCount ?? 0}
                  </span>
                  <span className="font-medium ml-2">Followers</span>
                </div>

                <div>
                  <span className="text-[#00d084] font-semibold">
                    {playlist ?? 0}
                  </span>
                  <span className="font-medium ml-2">Playlists</span>
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className="text-[#00d084] font-semibold">
                    {songCount ?? 0}
                  </span>
                  <span className="font-medium ml-2">Songs</span>
                </div>

                <div>
                  <span className="text-[#00d084] font-semibold">
                    {albumCount ?? 0}
                  </span>
                  <span className="font-medium ml-2">Albums</span>
                </div>

                <div>
                  <span className="text-[#00d084] font-semibold">
                    {fans ?? 0}
                  </span>
                  <span className="font-medium ml-2">Fans</span>
                </div>
              </>
            )}
          </div>
          </div>

        </div>
      </div>

      {/* ACTIONS */}
      {showFollowButton && !isCurrentUser && (
        <div className="px-4 pb-4 flex flex-wrap justify-center @xl:justify-start items-center gap-4">
          <Button
            variant={isFollowing ? "secondary" : "outline"}
            size="lg"
            onClick={toggleFollow}
            className="rounded-full h-14 px-6"
          >
            {isFollowing ? (
              <>
                <UserCheck className="mr-2" /> Following
              </>
            ) : (
              <>
                <UserPlus className="mr-2" /> Follow
              </>
            )}
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full h-14 w-14">
            <MoreHorizontal />
          </Button>
        </div>
      )}
    </div>
  );
}
