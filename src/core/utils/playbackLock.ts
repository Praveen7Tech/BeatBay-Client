import { toast } from "sonner";

export const playbackLockMessage = "Leave the private room to play your own music.";

export function notifyPlaybackLocked() {
  toast.info(playbackLockMessage, { id: "personal-playback-locked" });
}
