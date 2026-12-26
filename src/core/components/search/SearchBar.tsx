import { RootState } from "@/core/store/store";
import { setSearchQuery } from "@/features/user/slice/searchSlice";
import { Search, Home, LayoutGrid, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

interface SearchBarProps {
  placeholder?: string;
}

export const SearchBar = ({ placeholder = "Search music" }: SearchBarProps) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // get current query from redux
  const guest = useSelector((state: RootState) => !state.auth.user)
  const currentQury = useSelector((state: RootState)=> state.search.query)

  const [inputQuery, setInputQuery] = useState(currentQury)

  useEffect(()=>{
    setInputQuery(currentQury)
  },[currentQury])

   const HandleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputQuery(value);
    dispatch(setSearchQuery(value));

    if (value.length > 0) {
      navigate(`/search/${encodeURIComponent(value)}`);
    } else {
      navigate("/browse");
    }
  };

  const HandleClearQury = () =>{
    if (guest) {
      dispatch(setSearchQuery(""))
      navigate("/browse")
    }
    setInputQuery("")
  }
  
  return (
    <div className="flex items-center gap-2">
      {/* Home Button */}
      <Link
        to="/home" aria-label="Home"
        className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-[#282828] hover:bg-[#3e3e3e] items-center justify-center transition-colors"
      >
        <Home className="w-6 h-6 text-white" fill="white" />
      </Link>

      {/* Search Input Container */}
      <div className="relative flex flex-1 min-w-0 items-center">
        <div className="flex items-center bg-[#282828] hover:bg-[#3e3e3e] rounded-full px-2 sm:px-4 py-3 w-full max-w-100 transition-colors">
            <Search className="w-5 h-5 text-muted-foreground mr-1 sm:mr-3" />
            <div className="relative min-w-0 flex-1">
            <input
                type="text"
                maxLength={guest ? 100 : undefined}
                value={inputQuery}
                onChange={HandleInputChange}
                aria-label="Search music and profiles"
                placeholder={placeholder}
                className="bg-transparent w-full text-white placeholder:text-muted-foreground outline-none text-base sm:text-sm pr-5"
            />
            {inputQuery && (
                <button
                aria-label="Clear search"
                onClick={HandleClearQury}
                className="absolute right-0 top-1/2 -translate-y-1/2"
                >
                <X className="h-6 w-6 text-gray-400 hover:text-white" />
                </button>
            )}
            </div>
            <div className="w-px h-6 bg-[#727272] mx-1 sm:mx-3" />
            <Link to="/browse" aria-label="Browse">
                <LayoutGrid className="w-5 h-5 text-muted-foreground hover:text-white cursor-pointer transition-colors" />
            </Link>
        </div>
        </div>
    </div>
  );
};
