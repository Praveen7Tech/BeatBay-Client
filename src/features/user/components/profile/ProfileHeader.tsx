"use client"

import { Crown, User, LockKeyhole, LogOut, Pencil, BadgeInfo } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "@/features/auth/slices/authSlice"
import { useApi } from "@/core/hooks/api/useApi"
import { authApi } from "@/features/auth/services/authApi"
import type { RootState } from "@/core/store/store"
import { clearPlayBackState } from "@/core/service/playerStorageService"
import { Link } from "react-router-dom"
import { SpinnerCustom } from "@/components/ui/spinner"
interface profileHeaderProps {
  onEditClick: () => void
  onEditPasswordClick?: () => void
}

export function ProfileHeader({ onEditClick, onEditPasswordClick }: profileHeaderProps) {
  const dispatch = useDispatch()
  const user = useSelector((state: RootState) => state.auth.user)
  const { execute: Logout } = useApi(authApi.logout)

  const handleLogout = async () => {
    try {
      await Logout(null)
      dispatch(logout())
      clearPlayBackState()
      window.location.href = "/login"
    } catch (error) {
      console.error("Error during logout:", error)
    }
  }

  if (!user) return <SpinnerCustom />;

  const actionStyle = "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#00d084] cursor-pointer"

  return (
    <header className="relative isolate overflow-hidden bg-linear-to-b from-[#1a4d2e] to-[#0f0f0f]">
      {/* Decorative record grooves */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 -z-10 hidden size-[26rem] place-items-center rounded-full border border-white/10 bg-[repeating-radial-gradient(circle,transparent_0_6px,rgba(255,255,255,0.06)_7px,transparent_8px)] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] @2xl:grid">
        <div className="grid size-32 place-items-center rounded-full border border-white/10 bg-[#1a4d2e]">
          <div className="size-4 rounded-full bg-[#0f0f0f]" />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-7 @lg:p-8">
        <div className="flex flex-col items-center gap-5 text-center @md:flex-row @md:text-left @2xl:pr-36">
          <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-[#0f0f0f] bg-[#2b2b2b] shadow-xl @lg:size-36">
            {user.profilePicture ? (
              <img
                src={user.profilePicture}
                alt={`${user.name}'s profile`}
                className="size-full object-cover"
              />
            ) : (
              <User className="size-12 text-gray-400" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">My profile</p>
            <h1 className="my-2 text-3xl font-bold tracking-tight wrap-anywhere @lg:text-5xl">{user.name}</h1>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-gray-300 @md:justify-start">
              <span><strong className="text-[#00d084]">{user.followingCount}</strong> Following</span>
              <span><strong className="text-[#00d084]">{user.followingCount}</strong> Followers</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-b border-[#2a2a2a] pb-6 @md:justify-start">
          <button type="button" onClick={onEditClick} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#00d084] px-3 py-2.5 text-sm font-bold text-[#0f0f0f] transition hover:brightness-110">
            <Pencil size={16} /> Edit profile
          </button>
          <button type="button" onClick={onEditPasswordClick} className={actionStyle}>
            <LockKeyhole size={16} /> Edit password
          </button>
          <Link to="/subscription" className={actionStyle}>
            <Crown size={16} className="text-yellow-400" /> Premium plans
          </Link>
          <Link to="/premium/details" className={actionStyle}>
            <BadgeInfo size={16} /> Premium info
          </Link>
          <button type="button" onClick={handleLogout} className="inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold text-gray-300 hover:bg-white/10 hover:text-white @3xl:ml-auto">
            <LogOut size={16} /> Log out
          </button>
        </div>
      </div>
    </header>
  )
}
