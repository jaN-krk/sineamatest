"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  ["Ke\u015ffet", "/#akilli-oneri"],
  ["Filmler", "/filmler"],
  ["Diziler", "/diziler"],
  ["Vizyonda", "/vizyonda"],
  ["Yak\u0131nda", "/yakinda"],
  ["Listeler", "/kullanici-listeleri"],
  ["Blog", "/blog"],
  ["Giri\u015f", "/giris"],
  ["Kay\u0131t Ol", "/kayit"]
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Men\u00fcy\u00fc a\u00e7"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-white/12 text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] backdrop-blur transition active:scale-95 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <button
            type="button"
            aria-label="Men\u00fcy\u00fc kapat"
            className="absolute inset-0 bg-black/68 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-3 top-3 overflow-hidden rounded-[28px] border border-white/14 bg-[#09090B] p-4 text-white shadow-[0_28px_90px_rgba(0,0,0,0.52)]">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[22px] font-black tracking-[-0.04em]">
                Cine<span className="text-primary">Scope</span>
              </p>
              <button
                type="button"
                aria-label="Men\u00fcy\u00fc kapat"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-2">
              {links.map(([label, href]) => (
                <Link
                  key={`${label}-${href}`}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[54px] items-center justify-between rounded-[18px] border border-white/8 bg-white/[0.06] px-4 text-sm font-black text-white transition active:bg-primary"
                >
                  {label}
                  <span className="text-white/42">-&gt;</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
