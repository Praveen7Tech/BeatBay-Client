import { useGuestPrompt } from "@/features/user/hooks/useGuestPrompt";
import { Compass, Heart, Home, Library, Users } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sidebar } from "../components/left sidebar/sidebar"
import { useEffect, useState } from "react"

const links = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: Compass, label: "Browse", path: "/browse" },
  { icon: Heart, label: "Liked", path: "/liked-songs" },
  { icon: Users, label: "Room", path: "/private-room" },
]

export default function BottomNavigation() {
  const prompt = useGuestPrompt()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia("(min-width: 64rem)")
    const close = () => setOpen(false)
    desktop.addEventListener("change", close)
    return () => desktop.removeEventListener("change", close)
  }, [open])

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-50 flex bg-black pb-[env(safe-area-inset-bottom)] text-xs text-gray-400 lg:hidden">
      {links.map(({ icon: Icon, label, path }) => (
        <NavLink key={path} to={path}
          onClick={prompt && (path === "/liked-songs" || path === "/private-room") ? (event) => {
            event.preventDefault()
            prompt(path === "/private-room" ? "room" : "like")
          } : undefined}
          className="flex h-16 flex-1 flex-col items-center justify-center gap-1 aria-[current=page]:text-[#00d084]">
          <Icon size={20} />{label}
        </NavLink>
      ))}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="flex h-16 flex-1 flex-col items-center justify-center gap-1 data-[state=open]:text-[#00d084]">
          <Library size={20} />Library
        </PopoverTrigger>
        <PopoverContent aria-label="Your library" side="top" align="end" className="mr-2 h-[min(36rem,75dvh)] w-auto border-0 bg-black text-white p-0 lg:hidden [&_aside]:max-w-[90vw]">
          <Sidebar />
        </PopoverContent>
      </Popover>
    </nav>
  )
}
