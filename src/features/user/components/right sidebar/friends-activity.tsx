import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Check, User, X, Radio, LoaderCircle } from "lucide-react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion"; 
import { RootState } from "@/core/store/store";
import { Friends } from "../../utils/api.types";
import { useFriendActions } from "@/core/hooks/private-room/actions/useFriendsActions";
import { useFriendsActivity } from "./useFriendsActivity";
import { cn } from "@/lib/utils";

const FriendsActivity = ({ inRoom = false }: { inRoom?: boolean }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const inviteState = useSelector((state: RootState) => state.inviteState.invites);

  const { friends, isLoading, isError, error } = useFriendsActivity();
  //useFriendsActivityListeners();
  const { sendInvite, acceptInvite, rejectInvite } = useFriendActions();

  // 2. MEMOIZED SORTING: Re-sorts automatically when inviteState changes via Sockets
  const sortedFriends = useMemo(() => {
    // Status Weighting Logic
    const statusWeight: Record<string, number> = {
      connected: 0, // Top: Listening together
      recieved: 1,  // Next: Action needed
      none: 2,      // Next: Online & Available
      pending: 3,   // Next: Waiting for them
      offline: 4,   // Bottom: Offline
    };
    if (!friends?.friends) return [];

    return [...friends.friends].sort((a, b) => {
      const stateA = inviteState[a.id] ?? "offline";
      const stateB = inviteState[b.id] ?? "offline";

      if (statusWeight[stateA] !== statusWeight[stateB]) {
        return statusWeight[stateA] - statusWeight[stateB];
      }
      return a.name.localeCompare(b.name); // Alphabetical secondary sort
    });
  }, [friends, inviteState]);

  if (isLoading) return <div className="flex justify-center p-8"><LoaderCircle aria-label="Loading friends" className="size-5 animate-spin text-spotify-secondary" /></div>;
  if (isError) return <p className="text-red-500 text-sm p-4">Error: {error?.message}</p>;

  return (
    <div className="pb-3">
      <div className={inRoom ? "mb-4" : "sticky top-0 z-10 flex items-center justify-between bg-spotify-dark px-5 py-4"}>
        <h2 className={inRoom ? "text-xl font-bold tracking-tight" : "text-sm font-bold text-spotify-secondary uppercase tracking-widest"}>
          {inRoom ? "Invite friends" : "Friends Activity"}
        </h2>
        {!inRoom && <User size={16} className="text-spotify-secondary" />}
      </div>

      <div className={inRoom ? "relative grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3" : "relative space-y-1 px-3"}>
        {/* AnimatePresence handles items being added/removed */}
        <AnimatePresence mode="popLayout">
          {sortedFriends.map((friend: Friends) => {
            if (friend.id === user?.id) return null;

            const state = inviteState[friend.id] ?? "offline";
            const isOffline = state === "offline";
            const isInJam = state === "connected";

            return (
                <motion.div
                  key={friend.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={cn("group flex min-w-0 items-center gap-3", inRoom
                    ? "rounded-xl border border-[#282828] bg-[#181818] p-4 hover:bg-[#202020]"
                    : "rounded-lg p-2 hover:bg-[#1a1a1a]")}
                >
                  {/* PROFILE SECTION */}
                  <Link to={`/profile/${friend.id}`} className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-spotify-dark flex items-center justify-center overflow-hidden border border-[#282828]">
                      {friend.profilePicture ? (
                        <img src={friend.profilePicture} alt={friend.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="h-5 w-5 text-spotify-secondary" />
                      )}
                    </div>

                    {!isOffline && (
                      <span
                        className={cn(
                          "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-black bg-[#1DB954]",
                          isInJam && "animate-pulse"
                        )}
                      />
                    )}
                  </Link>

                  {/* NAME & STATUS */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{friend.name}</p>
                    <p className="text-[11px] text-spotify-secondary truncate">
                      {isOffline ? "Offline" : isInJam ? "Listening in a Jam" : "Online"}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="ml-auto flex items-center gap-2">
                    {isOffline ? (
                      <span className="text-[10px] text-[#535353] font-medium">--</span>
                    ) : state === "connected" ? (
                      <Radio size={16} className="text-[#1DB954]" />
                    ) : state === "recieved" ? (
                      <div className="flex gap-1">
                        <button
                          aria-label={`Accept invitation from ${friend.name}`}
                          onClick={() => acceptInvite(friend.id)}
                          className="p-1.5 rounded-full bg-[#1DB954] text-black hover:scale-110 transition"
                        >
                          <Check size={14} strokeWidth={3} />
                        </button>
                        <button
                          aria-label={`Decline invitation from ${friend.name}`}
                          onClick={() => rejectInvite(friend.id)}
                          className="p-1.5 rounded-full bg-[#ff4d4d] text-white hover:scale-110 transition"
                        >
                          <X size={14} strokeWidth={3} />
                        </button>
                      </div>
                    ) : state === "pending" ? (
                      <span className="text-[10px] text-[#1DB954] font-bold animate-pulse">Sent</span>
                    ) : (
                      <button
                        onClick={() => sendInvite(friend.id)}
                        className={inRoom
                          ? "cursor-pointer rounded-full bg-[#00d084] px-4 py-2 text-xs font-bold text-black hover:brightness-110"
                          : "hidden group-hover:block px-3 py-1 text-[11px] font-bold border border-spotify-secondary rounded-full text-white hover:border-white transition-all"}
                      >
                        Invite
                      </button>
                    )}
                  </div>
                </motion.div>
              );

          })}
        </AnimatePresence>
      </div>

      {friends?.friends.length === 0 && (
        <p className="text-xs text-spotify-secondary text-center mt-3 italic">Follow friends to see activity</p>
      )}
    </div>
  );
};

export default FriendsActivity;
