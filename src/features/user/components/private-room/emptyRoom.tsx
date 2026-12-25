import { Headphones, LockKeyhole } from "lucide-react";
import FriendsActivity from "../right sidebar/friends-activity";

const EmptyRoom = () => (
  <div className="@container min-h-full bg-[#0f0f0f] text-white">
    <header className="relative isolate overflow-hidden bg-linear-to-br from-[#1a4d2e] via-[#122b20] to-[#0f0f0f]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-9 @lg:px-8 @2xl:py-12">
        <div className="max-w-md">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#00d084]">
            <LockKeyhole size={15} /> Private room
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight @lg:text-4xl @3xl:text-5xl">
            Listen together
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-300 @lg:text-base">
            Invite an online friend to start a room. Once they join, add songs to the queue and listen in sync.
          </p>
        </div>
        <div aria-hidden="true" className="relative mr-4 hidden size-36 shrink-0 place-items-center @lg:grid @3xl:mr-12 @3xl:size-44">
          <div className="absolute size-[180%] rounded-full bg-[repeating-radial-gradient(circle,transparent_0_16px,rgba(0,208,132,0.15)_17px,transparent_18px)]" />
          <div className="absolute inset-0 rounded-full border border-[#00d084]/30 bg-linear-to-br from-[#1a4d2e] to-[#0d0d0d] shadow-2xl" />
          <Headphones className="relative size-1/2 text-[#00d084]" strokeWidth={1.5} />
          <div className="absolute -right-1 top-1/4 size-3 rounded-full bg-[#00d084] shadow-[0_0_15px_#00d084]" />
        </div>
      </div>
    </header>
    <div className="mx-auto max-w-6xl p-5 @lg:p-8">
      <FriendsActivity inRoom />
    </div>
  </div>
);

export default EmptyRoom;
