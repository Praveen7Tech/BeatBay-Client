import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { GuestPromptContext, type GuestAction } from "../../hooks/useGuestPrompt";
import { ListenerShell } from "./layout";

const headlines = {
  play: "Start listening with a free BeatBay account",
  playlist: "Build your playlists with a free BeatBay account",
  like: "Save your favorites with a free BeatBay account",
  follow: "Follow artists and friends on BeatBay",
  room: "Listen together with a free BeatBay account",
  account: "Get more from music with a free BeatBay account",
};

export default function GuestLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const queryClient = useQueryClient();
  const [action, setAction] = useState<GuestAction>("play");
  const [artwork, setArtwork] = useState<string>();

  const prompt = useCallback((next: GuestAction, cover?: string) => {
    const songs = queryClient.getQueryData<{ coverImageUrl: string }[]>(["guest", "songs", "home"]);
    setAction(next);
    setArtwork(cover || songs?.[0]?.coverImageUrl);
    dialog.current?.showModal();
  }, [queryClient]);

  useEffect(() => {
    if (location.state?.showGuestPrompt) {
      prompt("account");
      navigate("/home", { replace: true, state: null });
    }
  }, [location.state, navigate, prompt]);

  return (
    <GuestPromptContext.Provider value={prompt}>
      <ListenerShell />
      <dialog
        ref={dialog}
        aria-labelledby="guest-title"
        className="m-auto max-h-[94dvh] w-[min(55rem,92vw)] max-w-none overflow-y-auto bg-transparent p-0 text-white backdrop:bg-black/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="grid items-center justify-items-center gap-5 rounded-xl bg-linear-to-b from-[#184837] to-[#242424] p-6 sm:grid-cols-2 sm:gap-8 sm:p-10 lg:gap-16 lg:p-16">
          <div className="grid aspect-square w-[min(44vw,25dvh)] place-items-center overflow-hidden rounded-lg bg-linear-to-br from-emerald-600 to-emerald-950 shadow-xl sm:w-full sm:max-w-82">
            {artwork ? (
              <img src={artwork} alt="" onError={() => setArtwork(undefined)} className="size-full object-cover" />
            ) : (
              <img src="/logos/logo-w.png" alt="" className="w-1/2" />
            )}
          </div>
          <div className="flex flex-col items-center text-center">
            <h2 id="guest-title" className="text-balance text-2xl font-extrabold leading-tight tracking-tight lg:text-4xl">
              {headlines[action]}
            </h2>
            <Link to="/signup" className="mt-6 rounded-full bg-spotify-green px-8 py-3.5 font-bold text-black transition hover:scale-105 focus-visible:outline-white">
              Sign up for free
            </Link>
            <button onClick={() => dialog.current?.close()} className="mt-4 rounded-full border border-white/50 px-8 py-3 font-bold hover:border-white">
              Keep browsing
            </button>
            <p className="mt-6 text-sm text-white/70 lg:mt-9">
              Already have an account? <Link to="/login" className="ml-1 font-bold text-white underline hover:text-spotify-green">Log in</Link>
            </p>
          </div>
        </div>
        <button onClick={() => dialog.current?.close()} className="mx-auto mt-3 block px-6 py-2 font-bold text-white/75 hover:text-white">
          Close
        </button>
      </dialog>
    </GuestPromptContext.Provider>
  );
}
