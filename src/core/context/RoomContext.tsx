import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState
} from "react";
import { useDispatch, useSelector, useStore } from "react-redux";
import { RootState } from "../store/store";
import { socket } from "../config/socket";
import { setCurrentSong, type SongData } from "@/features/user/slice/privateRoomSlice";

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

const RoomPlayerContext = createContext<RoomPlayerContextType | null>(null);

export const RoomPlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [audio] = useState(() => new Audio());
  const store = useStore<RootState>();

  const dispatch = useDispatch();
  const room = useSelector((s: RootState) => s.privateRoom);
  const user = useSelector((s: RootState) => s.auth.user);

  const songData = room.songData;
  const isHost = room.isActive && room.hostId === user?.id;
  const inCurrentRoom = useCallback(() => {
    const current = store.getState().privateRoom;
    return current.isActive && !!current.roomId && current.roomId === room.roomId;
  }, [store, room.roomId]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [userSync, setUserSync] = useState(false)
  const [volume, setVolumeState] = useState(50);

  // Clear the old source synchronously on leave, removal or room change.
  useLayoutEffect(() => {
    const reset = () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      setUserSync(false);
    };
    let previous = store.getState().privateRoom;
    const unsubscribe = store.subscribe(() => {
      const current = store.getState().privateRoom;
      if (previous.isActive && (!current.isActive || previous.roomId !== current.roomId)) reset();
      previous = current;
    });
    return () => {
      unsubscribe();
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, [audio, store]);

  // A delayed socket event must never start a player outside its room.
  useEffect(() => {
    const onPlayerAction = (song: SongData & { roomId?: string }) => {
      const current = store.getState().privateRoom;
      if (!current.isActive || !current.roomId || !song?.audioUrl) return;
      if (song.roomId && song.roomId !== current.roomId) return;
      dispatch(setCurrentSong(song));
    };
    socket.on("player_action", onPlayerAction);
    return () => { socket.off("player_action", onPlayerAction); };
  }, [dispatch, store]);

  const syncPlayback = useCallback(() => {
    const isCurrent = () => inCurrentRoom() && store.getState().privateRoom.songData === songData;
    if (!isCurrent()) return;
    if (!songData?.audioUrl) {
      audio.pause();
      setIsPlaying(false);
      setUserSync(false);
      return;
    }
    if (audio.getAttribute("src") !== songData.audioUrl) {
      audio.src = songData.audioUrl;
      audio.load();
    }
    const elapsed = songData.isPlaying && songData.updatedAt
      ? Math.max(0, (Date.now() - songData.updatedAt) / 1000)
      : 0;
    audio.currentTime = (songData.timestamp || 0) + elapsed;
    if (!songData.isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setUserSync(false);
      return;
    }
    audio.play().then(() => {
      if (!isCurrent() || audio.paused) return;
      setIsPlaying(true);
      setUserSync(false);
    }).catch((error) => {
      if (!isCurrent() || error.name === "AbortError") return;
      setIsPlaying(false);
      setUserSync(error.name === "NotAllowedError");
    });
  }, [audio, inCurrentRoom, songData, store]);

  useEffect(() => {
    if (room.isActive) syncPlayback();
  }, [room.isActive, syncPlayback]);

  /* ----------------------------------------
     AUDIO EVENTS
  ---------------------------------------- */
  useEffect(() => {

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);

    const onEnded = () => {
      if (isHost) skip("next");
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [audio, isHost, songData, room.queue, inCurrentRoom]);

    /* ----------------------------------------
     STOP PLAYBACH WHEN HOST GOT REFRESH/DISCONNECTED
  ---------------------------------------- */
    useEffect(() => {
      const handleHostPause = () => {
        audio.pause();
        setIsPlaying(false);
      };

      socket.on("host_playback_pause", handleHostPause);

      return () => {
        socket.off("host_playback_pause", handleHostPause);
      };
    }, [audio]);

  /* ----------------------------------------
     CONTROLS (HOST ONLY)
  ---------------------------------------- */
  const handlePlayPause = () => {
      if (!inCurrentRoom() || !isHost) return;

      /* START FIRST SONG */
      if (!songData) {
        if (room.queue.length === 0) return;

        const firstSong = room.queue[0];

        socket.emit("player_action", {
          roomId: room.roomId,
          songData: {
            ...firstSong,
            isPlaying: true,
            timestamp: 0,
            updatedAt: Date.now()
          }
        });

        return;
      }

      /* TOGGLE PLAY / PAUSE */
      const nextState = !isPlaying;

      if (nextState) void audio.play().catch(() => {});
      else audio.pause();

      setIsPlaying(nextState);

      socket.emit("player_action", {
        roomId: room.roomId,
        songData: {
          ...songData,
          isPlaying: nextState,
          timestamp: audio.currentTime,
          updatedAt: Date.now()
        }
      });
  };


  // SEEK HOST ACTION 
  const seek = (time: number) => {
    if (!inCurrentRoom() || !isHost || !songData) return;

    audio.currentTime = time;
    setCurrentTime(time);

    socket.emit("player_action", {
      roomId: room.roomId,
      songData: {
        ...songData,
        timestamp: time,
        updatedAt: Date.now()
      }
    });
  };

  // SKIP FORWARD / BACKWARD
  const skip = (dir: "next" | "prev") => {
    if (!inCurrentRoom() || !isHost || !songData || room.queue.length === 0) return;

    const index = room.queue.findIndex(s => s.id === songData.id);
    if (index === -1) return;

    const nextIndex =
      dir === "next"
        ? (index + 1) % room.queue.length
        : (index - 1 + room.queue.length) % room.queue.length;

    const nextSong = room.queue[nextIndex];

    socket.emit("player_action", {
      roomId: room.roomId,
      songData: {
        ...nextSong,
        isPlaying: true,
        timestamp: 0,
        updatedAt: Date.now()
      }
    });
  };

    // HANDLE SET VOLUME
  const handleSetVolume = useCallback(
      (v: number) => {
        setVolumeState(v);
        audio.volume = v/100
      },
      [audio],
  );


  return (
    <RoomPlayerContext.Provider
      value={{
        isPlaying,
        currentTime,
        duration,
        handlePlayPause,
        seek,
        skipNext: () => skip("next"),
        skipPrev: () => skip("prev"),
        syncPlayback,
        userSync,
        volume,
        setVolume: handleSetVolume
      }}
    >
      {children}
    </RoomPlayerContext.Provider>
  );
};

export const useRoomContext = () => {
  const ctx = useContext(RoomPlayerContext);
  if (!ctx) throw new Error("RoomPlayerContext missing");
  return ctx;
};
