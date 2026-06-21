import type { MediaItem } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";

const BILETINIAL_CINEMA_BASE = "https://biletinial.com/tr-tr/sinema";

export type TicketLink = {
  label: string;
  url: string;
  source: "admin" | "biletinial";
};

export function getTicketLink(media: Pick<MediaItem, "title" | "type" | "year" | "ticketUrl">): TicketLink | null {
  if (media.type !== "movie") return null;

  if (media.ticketUrl) {
    return {
      label: "Biletini Al",
      url: media.ticketUrl,
      source: "admin"
    };
  }

  return {
    label: "Biletini Al",
    url: `${BILETINIAL_CINEMA_BASE}/${slugify(media.title)}`,
    source: "biletinial"
  };
}

export function getCinemaListingsUrl() {
  return BILETINIAL_CINEMA_BASE;
}
