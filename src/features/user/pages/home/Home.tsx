
import { Link } from "react-router-dom"
import AlbumCard from "../../components/home/album-card" 
import { useHomeCatalog } from "@/core/hooks/api/useFetchHooks"
import { SpinnerCustom } from "@/components/ui/spinner"
import QuickLinks from "../../components/home/QuivkLinks"
export default function HomeContent({ guest }: { guest: boolean }) {
 
  const {data: songs, isLoading: songsLoading, isError: songsError} = useHomeCatalog("songs", guest)
  const {data: albums, isLoading: albumsLoading, isError: albumsError} = useHomeCatalog("albums", guest)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <QuickLinks/>
        {/* Popular Releases */}
        <div className="px-3 py-4 @lg:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg @md:text-xl font-bold">Popular Releases</h2>
            <Link 
              to={`/showall?type=songs`} 
              className="text-[#00d084] text-sm hover:underline"
            >
              Show All →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto [&>a]:w-36 @lg:[&>a]:w-42 [&>a]:shrink-0 pb-4 scrollbar-hide">
            {songsLoading ? <SpinnerCustom /> : songsError ? (
              <p role="alert" className="text-sm text-zinc-400">Unable to load songs right now.</p>
            ) : songs && songs.length > 0 ? (
              songs.map((song) => (
              <Link key={song.id} to={`/song/${song.id}`}>
              <AlbumCard {...song} type="song"/>
              </Link>
            ))
            ):(
              <p className="p-4 text-gray-500">Oops no songs found.</p>
            )  }
            
          </div>
        </div>

        {/* Trending Albums */}
        <div className="px-3 py-4 @lg:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg @md:text-xl font-bold">Trending Albums</h2>
            <Link 
              to={`/showall?type=albums`} 
              className="text-[#00d084] text-sm hover:underline"
            >
              Show All →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto [&>a]:w-36 @lg:[&>a]:w-42 [&>a]:shrink-0 pb-4 scrollbar-hide">
            {albumsLoading ? <SpinnerCustom /> : albumsError ? (
              <p role="alert" className="text-sm text-zinc-400">Unable to load albums right now.</p>
            ) : albums && albums.length > 0 ? (
              albums.map((album)=>(
              <Link key={album.id} to={`/album/${album.id}`}>
                <AlbumCard {...album} type="album"/>
              </Link>  
              ))
            ):(
              <p className="p-4 text-gray-500">Oops no albums found.</p>
            )}           
          </div>
        </div>
      </div>
    </div>
  )
}
