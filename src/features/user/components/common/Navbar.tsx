"use client"
import { SearchBar } from "@/core/components/search/SearchBar"
import { RootState } from "@/core/store/store"
import { ChevronDown, Crown} from "lucide-react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { NotificationDropdown } from "./NotificationComponent"

export default function Navbar() {
  const user = useSelector((state: RootState)=> state.auth.user)
  const isPremium = user?.isPremium
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 lg:h-24 bg-black/80 backdrop-blur-md z-50">
      <div className="flex items-center justify-between h-full px-1 gap-1 sm:px-4 sm:gap-3 lg:px-6">
        {/* Left Section - Logo and Back Button */}
        <div className="flex items-center gap-0 sm:gap-3 min-w-fit">
          <div className="flex items-center gap-2">
            <div className="hidden md:block lg:ml-6">
              <img src='\logos\logo.name-w.png' width={125} alt="" />
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={()=> window.history.back()}
            className="p-2 hover:bg-gray-900 rounded-lg transition-colors"
            aria-label="Go back"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Center Section - Search Bar */}
       <div className="min-w-0 flex-1 max-w-lg">
        <SearchBar/>
      </div>
        {!user ? (
          <div className="flex shrink-0 items-center gap-2 text-xs font-bold sm:gap-5 sm:text-sm">
            <Link to="/signup" className="text-white/75 hover:text-white">Sign up</Link>
            <Link to="/login" className="rounded-full bg-white px-3 py-2 text-black hover:bg-white/90 sm:px-7 sm:py-3">Log in</Link>
          </div>
        ) : (
        <div className="flex items-center gap-0 sm:gap-3 min-w-fit">
          {/* Notification Bell */}
          <NotificationDropdown/>

          {/* Profile Section */}
          <Link to='/profile'>
          <button
            className="flex items-center gap-2 px-1 sm:px-3 py-2 hover:bg-gray-900 rounded-lg transition-colors cursor-pointer group"
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 overflow-hidden">
                {user?.profilePicture ? (
                  <img
                    src={user?.profilePicture}
                    alt={`${user.name}'s profile`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    {/* {userInitials} */}
                  </div>
                )}
              </div>

            {/* Profile Info */}
            
            <div className="hidden lg:flex flex-col items-start">
              <span className="text-white font-semibold max-w-32 truncate text-lg">{user?.name}</span>
                {isPremium && (
                  <div className="flex items-center gap-1 text-yellow-400 text-xs">
                    <Crown className="w-4 h-4" />
                    <span>Premium</span>
                  </div>
                )}
            </div>
            

            {/* Dropdown Arrow */}
            <ChevronDown className="hidden sm:block w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </button>
          </Link>
        </div>
        )}
      </div>
    </nav>
  )
}
