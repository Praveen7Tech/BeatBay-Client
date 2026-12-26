import { createContext, useContext } from "react";

interface RoomPlayerContextType {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  handlePlayPause: () => void;
  seek: (time: number) => void;
  skipNext: () => void;
  skipPrev: () => void;
  syncPlayback: () => void;
  userSync: boolean;
  volume: number;
  setVolume: (v: number) => void;
}

export const RoomPlayerContext = createContext<RoomPlayerContextType | null>(null);

export const useRoomContext = () => {
  const ctx = useContext(RoomPlayerContext);
  if (!ctx) throw new Error("RoomPlayerContext missing");
  return ctx;
};
