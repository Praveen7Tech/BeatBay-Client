import { createContext, useContext } from "react";

export type GuestAction = "play" | "playlist" | "like" | "follow" | "room" | "account";
type GuestPrompt = (action: GuestAction, artwork?: string) => void;

export const GuestPromptContext = createContext<GuestPrompt | null>(null);
export const useGuestPrompt = () => useContext(GuestPromptContext);
