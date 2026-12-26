import { createContext, useContext } from "react";
import type { SongDetails } from "@/features/user/utils/api.types";

interface MusicPlayerContextType {
  currentSong: SongDetails | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isRepeating: boolean;
  playPause: () => void;
  seekTime: (time: number) => void;
  setVolume: (volume: number) => void;
  skipForward: () => void;
  skipBackward: () => void;
  startPlayback: (songs: SongDetails[],contextId: string, startIndex?: number) => void;
  toggleRepeat: () => void;
  currentContextId: string | null;
}

export const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(
  undefined,
);

export const usePlayer = () => {
  const context = useContext(MusicPlayerContext);
  if (!context)
    throw new Error("usePlayer must be used within AudioPlayerProvider");
  return context;
};
