"use client"

import { useParams, useSearchParams, Link } from "react-router-dom"
import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { Search } from "lucide-react"
import { Input } from "@/core/components/input/Input"
import AlbumCard from "../../components/home/album-card"
import { Pagination } from "../../components/pagination/pagination"
import { SpinnerCustom } from "@/components/ui/spinner"
import { userApi } from "../../services/userApi"

//const LANGUAGES = ["All", "Malayalam", "English", "Hindi", "Tamil"]

export default function ExplorePage({ guest }: { guest: boolean }) {
  const { query: routeQuery } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  // Extract filters from URL with defaults
  const type = searchParams.get("type") || "songs"
  const page = parseInt(searchParams.get("page") || "1")
  const query = searchParams.get("q") ?? routeQuery ?? ""
  const lang = searchParams.get("lang") || "All"

  const isSongs = type === "songs"

  // Fetch data using React Query
  const { data, isLoading, isPlaceholderData, isError } = useQuery({
    queryKey: [guest ? "guest" : "listener", type, page, query, lang],
    queryFn: () => guest ? userApi.catalog(isSongs ? "songs" : "albums", { page, q: query, limit: 12 }) : userApi.fetchPaginatedData({
      type,
      page,
      limit: 2,
      q: query,
      genre: lang === "All" ? undefined : lang
    }),
    placeholderData: keepPreviousData, // Smooth transition between pages
  })

  // Helper to update specific search params without losing others
  const updateParams = (newParams: Record<string, string | number | undefined>) => {
    setSearchParams((prev) => {
      Object.entries(newParams).forEach(([key, value]) => {
        if (value === undefined || (value === "" && !routeQuery)) {
          prev.delete(key)
        } else {
          prev.set(key, value.toString())
        }
      })
      return prev
    })
  }

  if (isError) return <p role="alert" className="p-6">Unable to load the catalog.</p>
  if (isLoading && !isPlaceholderData) return <SpinnerCustom />

  return (
    <div className="min-h-full text-white p-3 @lg:p-6 flex flex-col">
      <div className="max-w-7xl mx-auto w-full grow flex flex-col">
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">{isSongs ? "All Songs" : "All Albums"}</h1>
          </div>

          {guest && (
            <div className="flex gap-2">
              {["songs", "albums"].map((category) => (
                <button key={category} aria-pressed={type === category}
                  className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold capitalize aria-pressed:bg-white aria-pressed:text-black"
                  onClick={() => updateParams({ type: category, page: 1 })}>
                  {category}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-col @3xl:flex-row gap-4 justify-between items-start md:items-center">
            {/* Search Input */}
            <div hidden={guest && !!routeQuery} className="relative w-full max-w-96 [&_input]:w-full [&_input]:pl-10">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={`Search ${isSongs ? "songs" : "albums"}...`}
                maxLength={guest ? 100 : undefined}
                value={query}
                onChange={(e) => updateParams({ q: e.target.value, page: 1 })}
              />
            </div>

            {/* Language Filter */}
            {/* {isSongs && (
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
                {LANGUAGES.map((l) => (
                  <Button
                    key={l}
                    variant={lang === l ? "default" : "secondary"}
                    size="sm"
                    onClick={() => updateParams({ lang: l, page: 1 })}
                    className={lang === l ? "bg-[#00d084] text-black" : "bg-[#1a1a1a] hover:bg-[#2a2a2a]"}
                  >
                    {l}
                  </Button>
                ))}
              </div>
            )} */}
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-2 @md:grid-cols-3 @2xl:grid-cols-4 @4xl:grid-cols-5 @6xl:grid-cols-6 gap-6">
          {data?.docs && data.docs.length > 0 ? (
            data.docs.map((item) => (
              <Link key={item.id} to={`/${isSongs ? "song" : "album"}/${item.id}`}>
                <AlbumCard
                  title={item.title}
                  coverImageUrl={item.coverImageUrl}
                  type={isSongs ? "song" : "album"}
                />
              </Link>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-500">
              No results found matching your filters.
            </div>
          )}
        </div>

        {/* Server-Side Pagination */}
        <Pagination
          currentPage={page}
          totalPages={data?.totalPages || 1}
          onPageChange={(newPage) => updateParams({ page: newPage })}
        />
      </div>
    </div>
  )
}
