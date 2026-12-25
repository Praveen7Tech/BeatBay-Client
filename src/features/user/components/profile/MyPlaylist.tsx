"use client";

import { Link } from "react-router-dom";
import { useUserPlayLists } from "@/core/hooks/api/useFetchHooks";
import { Music, ArrowUpRight } from "lucide-react";
import { SpinnerCustom } from "@/components/ui/spinner";

export function MyPlaylists() {
  const page = 1, limit=5

  const { data: playlistsData, isLoading, isError, error } = useUserPlayLists(page,limit);

  if (isLoading) return <SpinnerCustom/>;
  if (isError) return <p>{error.message}</p>;

  const playlists = playlistsData?.playlists
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold tracking-tight text-white">My playlists</h2>
        <Link to="/playLists" className="inline-flex items-center gap-1 text-sm font-semibold text-[#00d084] hover:underline">
          Show all <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 @md:grid-cols-3 @2xl:grid-cols-5">
        {playlists && playlists.length > 0 ? (
          playlists.map((playlist) => {
            const imageUrl = playlist.coverImageUrl
              ? playlist.coverImageUrl
              : null;

            return (
              <Link to={`/playList/${playlist.id}`} key={playlist.id}>
                <div className="group">
                  {/* IMAGE WRAPPER */}
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#2b2b2b] flex items-center justify-center shadow-lg group-hover:ring-2 group-hover:ring-[#00d084] transition-shadow">

                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt=""
                        className="w-full h-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                      />
                    ) : (
                      <Music className="w-12 h-12 text-gray-400" />
                    )}
                  </div>

                  {/* TITLE */}
                  <p className="font-semibold text-sm mt-3 line-clamp-1 text-white">
                    {playlist.name}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <p className="col-span-full rounded-xl border border-dashed border-[#2a2a2a] py-8 text-center text-sm text-gray-400">No playlists yet.</p>
        )}
      </div>
    </section>
  );
}
