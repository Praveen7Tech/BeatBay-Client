import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import { useQuery } from "@tanstack/react-query";
import { Heart, ListPlus, Play } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { SpinnerCustom } from "@/components/ui/spinner";
import { userApi } from "../../services/userApi";

export default function GuestRelease() {
  const prompt = useGuestPrompt();
  const { songId, albumId } = useParams();
  const id = songId ?? albumId;
  const type = songId ? "songs" : "albums";
  const { data, isLoading, isError } = useQuery({
    queryKey: ["guest", type, id],
    queryFn: () => userApi.catalog(type, { id }),
    retry: false,
  });
  const release = data?.docs[0];
  if (isLoading) return <SpinnerCustom />;
  if (!release) return (
    <div className="p-6">
      <p role="alert">{isError ? "Unable to load this release." : "This release is unavailable."}</p>
      <Link to="/home" className="text-spotify-green">Back to home</Link>
    </div>
  );

  return (
    <section className="flex flex-col gap-6 bg-linear-to-b from-[#214738] to-transparent p-5 @2xl:flex-row @2xl:items-end @2xl:p-10">
      <img src={release.coverImageUrl} alt="" className="mx-auto aspect-square w-56 shrink-0 rounded-lg object-cover shadow-xl @2xl:mx-0" />
      <div className="min-w-0">
        <p className="text-sm font-semibold">{songId ? "Song" : "Album"}</p>
        <h1 className="my-3 text-3xl font-black @2xl:text-5xl">{release.title}</h1>
        <p className="text-white/80">{release.artistName}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button onClick={() => prompt?.("play", release.coverImageUrl)} aria-label="Play" className="grid size-14 place-items-center rounded-full bg-spotify-green text-black hover:scale-105">
            <Play fill="currentColor" className="translate-x-px" />
          </button>
          {songId && <>
            <button onClick={() => prompt?.("like", release.coverImageUrl)} aria-label="Like song" className="p-2 hover:text-spotify-green"><Heart /></button>
            <button onClick={() => prompt?.("playlist", release.coverImageUrl)} className="flex items-center gap-2 text-sm font-semibold hover:text-spotify-green">
              <ListPlus /> Add to playlist
            </button>
          </>}
          <button className="rounded-full border border-white/50 px-4 py-2 text-sm font-bold hover:border-white" onClick={() => prompt?.("follow", release.coverImageUrl)}>Follow</button>
        </div>
      </div>
    </section>
  );
}
