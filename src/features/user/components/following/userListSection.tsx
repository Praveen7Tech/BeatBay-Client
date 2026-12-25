"use client";

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FollowingCard } from "./FollowingCard";

export type UserItem = {
  id: string;
  name: string;
  role: string;
  profilePicture?: string;
};

type Props = {
  title: string;
  users: UserItem[];
  showAllLink: string;
};

export function UserListSection({
  title,
  users,
  showAllLink,
}: Props) {
  
  return (
    <section className="min-w-0 rounded-xl border border-[#2a2a2a] p-4 @lg:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        <Link to={showAllLink} className="inline-flex items-center gap-1 text-sm font-semibold text-[#00d084] hover:underline">
          Show all <ArrowUpRight size={16} />
        </Link>
      </div>
      {users.length > 0 ? (
        <div className="-mx-2 space-y-1">
          {users.slice(0, 5).map((user) => (
            <FollowingCard key={user.id} {...user} compact />
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-gray-400">No users yet.</p>
      )}
    </section>
  );
}
