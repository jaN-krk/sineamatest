"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { CastProfile } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";

type CastGridProps = {
  members: CastProfile[];
  limit?: number;
  compact?: boolean;
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase("tr"))
    .join("");
}

function CastPhoto({ member, compact = false }: { member: CastProfile; compact?: boolean }) {
  const [failed, setFailed] = useState(!member.image);

  return (
    <div
      className={
        compact
          ? "relative h-20 w-20 shrink-0 overflow-hidden rounded-[22px] bg-[#181818]"
          : "relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#181818]"
      }
    >
      {!failed ? (
        <Image
          src={member.image}
          alt={member.name}
          fill
          unoptimized
          sizes={compact ? "80px" : "(min-width: 1024px) 220px, 45vw"}
          className="object-cover transition duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(185,28,28,.38),transparent_34%),linear-gradient(145deg,#252525,#070707)] text-lg font-black text-white">
          {initials(member.name)}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}

export function CastGrid({ members, limit, compact = false }: CastGridProps) {
  const visibleMembers = members.slice(0, limit ?? members.length);

  if (!visibleMembers.length) {
    return (
      <div className="rounded-[20px] border border-black/5 bg-[#FAFAFA] p-5 text-sm font-semibold text-[#555555] dark:border-white/10 dark:bg-white/5 dark:text-white/64">
        Oyuncu görselleri ve karakter bilgileri güncelleniyor.
      </div>
    );
  }

  if (compact) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {visibleMembers.map((member) => (
          <Link
            key={`${member.name}-${member.character}`}
            href={`/oyuncu/${slugify(member.name)}`}
            className="group flex min-h-[116px] items-center gap-4 rounded-[22px] border border-black/5 bg-[#FAFAFA] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_42px_rgba(17,17,17,0.1)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <CastPhoto member={member} compact />
            <div className="min-w-0">
              <p className="truncate text-base font-black text-[#111111] dark:text-white">{member.name}</p>
              <p className="mt-1 line-clamp-2 text-sm text-[#555555] dark:text-white/58">{member.character}</p>
            </div>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {visibleMembers.map((member) => (
        <Link
          key={`${member.name}-${member.character}`}
          href={`/oyuncu/${slugify(member.name)}`}
          className="group overflow-hidden rounded-[24px] border border-black/5 bg-white p-2 shadow-[0_16px_42px_rgba(17,17,17,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(17,17,17,0.15)] dark:border-white/10 dark:bg-[#101010]"
        >
          <CastPhoto member={member} />
          <div className="p-3">
            <p className="line-clamp-1 text-sm font-black text-[#111111] dark:text-white">{member.name}</p>
            <p className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-[#555555] dark:text-white/58">{member.character}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
