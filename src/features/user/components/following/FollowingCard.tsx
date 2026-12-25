import { Link } from "react-router-dom";

interface FollowingCardProps {
  id: string;
  name: string;
  profilePicture?: string;
  role?: string;
  compact?: boolean;
}

export const FollowingCard = ({ id, name, profilePicture, role, compact }: FollowingCardProps) => {
  const path = role == "user" ? "profile" : role
  return (
    <Link
      to={`/${path}/${id}`}
      className={compact
        ? "grid grid-cols-[2.75rem_1fr] items-center gap-x-3 rounded-lg p-2 transition-colors hover:bg-[#282828]"
        : "group p-4 rounded-md hover:bg-[#282828] transition-all duration-300 cursor-pointer"
      }
    >
      <div className={compact ? "row-span-2" : "relative mb-4"}>
        <div className="aspect-square rounded-full overflow-hidden bg-[#282828] flex items-center justify-center">
          {profilePicture ? (
            <img
              src={profilePicture}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-[#535353] to-[#282828] flex items-center justify-center">
              <span className={compact ? "text-lg text-spotify-secondary font-bold" : "text-4xl text-spotify-secondary font-bold"}>{name.charAt(0)}</span>
            </div>
          )}
        </div>
      </div>
      <h3 className={compact ? "truncate text-sm font-semibold" : "text-white font-bold text-base truncate mb-1"}>{name}</h3>
      <p className={compact ? "text-xs capitalize text-[#a7a7a7]" : "text-[#a7a7a7] text-sm"}>{role}</p>
    </Link>
  );
};
