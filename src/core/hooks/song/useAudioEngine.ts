import { useState, useCallback, useEffect } from "react";

export const useAudioEngine = () => {
  const [audio] = useState(() => new Audio());

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration || 0);
    const onPlay = () => setIsPlaying(!audio.paused);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
    };
  }, [audio]);

  // Start the media request immediately so pause() also cancels pending playback.
  const loadAndPlay = useCallback(
    async (url: string, startTime = 0) => {
      if (audio.src !== url) {
        audio.src = url;
        audio.load();
      }
      audio.currentTime = startTime;
      try {
        await audio.play();
      } catch (error) {
        if ((error as Error).name !== "AbortError") console.warn("Playback blocked", error);
      }
    },
    [audio]
  );

  const toggle = useCallback(() => {
    if (audio.paused) void audio.play().catch(() => {});
    else audio.pause();
  }, [audio]);

  const seek = useCallback((time: number) => {
    audio.currentTime = time;
  }, [audio]);

  const setVol = useCallback((v: number) => {
    audio.volume = v / 100;
  }, [audio]);

  const setLoop = useCallback((loop: boolean) => {
    audio.loop = loop;
  }, [audio]);

  return {
    audio,
    isPlaying,
    currentTime,
    duration,
    toggle,
    seek,
    setVol,
    loadAndPlay,
    setLoop,
  };
};
