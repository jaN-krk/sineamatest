import type { MediaItem } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";

export type CinemaChain = {
  name: string;
  city: string;
  district: string;
  address: string;
  lat: number;
  lng: number;
  formats: string[];
  ticketUrl: string;
  mapsUrl: string;
  priceNote: string;
};

export type TicketProvider = {
  name: string;
  label: string;
  url: string;
  note: string;
};

export const cinemaChains: CinemaChain[] = [
  {
    name: "Paribu Cineverse İstinyePark & IMAX",
    city: "İstanbul",
    district: "Sarıyer",
    address: "İstinyePark AVM, Sarıyer",
    lat: 41.1097,
    lng: 29.0328,
    formats: ["IMAX", "3D", "Gold Class"],
    ticketUrl: "https://www.paribucineverse.com/sinemalar/istinyepark",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paribu+Cineverse+IstinyePark+IMAX",
    priceNote: "Standart, premium ve IMAX seans fiyatları salona ve saate göre değişir."
  },
  {
    name: "Paribu Cineverse Akasya",
    city: "İstanbul",
    district: "Üsküdar",
    address: "Akasya AVM, Üsküdar",
    lat: 41.0008,
    lng: 29.0546,
    formats: ["IMAX", "ScreenX", "3D"],
    ticketUrl: "https://www.paribucineverse.com/sinemalar/akasya",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paribu+Cineverse+Akasya",
    priceNote: "IMAX ve ScreenX salonlarında fiyat farkı uygulanabilir."
  },
  {
    name: "Paribu Cineverse Zorlu Center",
    city: "İstanbul",
    district: "Beşiktaş",
    address: "Zorlu Center, Beşiktaş",
    lat: 41.0675,
    lng: 29.0163,
    formats: ["Sky Auditorium", "VIP", "3D"],
    ticketUrl: "https://www.paribucineverse.com/sinemalar/zorlu-center",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paribu+Cineverse+Zorlu+Center",
    priceNote: "VIP ve premium salonlarda fiyat standart seansa göre daha yüksek olabilir."
  },
  {
    name: "Cinetech Mall of İstanbul",
    city: "İstanbul",
    district: "Başakşehir",
    address: "Mall of İstanbul, Başakşehir",
    lat: 41.0633,
    lng: 28.8078,
    formats: ["2D", "3D"],
    ticketUrl: "https://biletinial.com/tr-tr/mekan/cinetech-mall-of-istanbul",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cinetech+Mall+of+Istanbul",
    priceNote: "Biletinial üzerinden salon ve seans bazlı fiyat görülebilir."
  },
  {
    name: "Paribu Cineverse ANKAmall",
    city: "Ankara",
    district: "Yenimahalle",
    address: "ANKAmall AVM, Yenimahalle",
    lat: 39.9506,
    lng: 32.8339,
    formats: ["2D", "3D", "MPX"],
    ticketUrl: "https://www.paribucineverse.com/sinemalar/ankamall",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paribu+Cineverse+ANKAmall",
    priceNote: "Hafta içi kampanya ve seans saatine göre fiyat değişebilir."
  },
  {
    name: "Cinetech Mall of Antalya",
    city: "Antalya",
    district: "Kepez",
    address: "Mall of Antalya, Kepez",
    lat: 36.9197,
    lng: 30.7886,
    formats: ["2D", "3D"],
    ticketUrl: "https://biletinial.com/tr-tr/mekan/mall-of-antalya-",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cinetech+Mall+of+Antalya",
    priceNote: "Güncel fiyat ve seans bilgisi Biletinial salon sayfasında açılır."
  }
];

export const cinemaFormatHighlights = [
  { name: "IMAX", text: "Büyük perde, yüksek parlaklık ve güçlü ses isteyenler için." },
  { name: "ScreenX", text: "Yan duvarlara taşan geniş görüntü deneyimi." },
  { name: "4DX", text: "Hareketli koltuk, rüzgar ve efektlerle aksiyon filmleri için." },
  { name: "D-BOX", text: "Koltuk hareketiyle sahne ritmini hissettiren seçenek." },
  { name: "Gold Class / VIP", text: "Daha rahat koltuk ve premium salon deneyimi." }
];

export const cinemaPriceInsights = [
  {
    label: "Biletinial fiyat aralığı",
    value: "140 TL - 920 TL",
    note: "Biletinial sinema satışlarında görünen genel fiyat aralığı."
  },
  {
    label: "Paribu Cineverse Sinema Günü",
    value: "2D 140 TL / 3D 150 TL",
    note: "Kampanya koşullarına göre pazartesi/çarşamba seçili formatlarda."
  },
  {
    label: "Premium format",
    value: "Salona göre değişir",
    note: "IMAX, 4DX, ScreenX, D-Box, Gold Class ve VIP için satış sayfasından kontrol edilir."
  }
];

export function ticketProvidersFor(media: Pick<MediaItem, "title" | "ticketUrl">): TicketProvider[] {
  const encoded = encodeURIComponent(media.title);
  const slug = slugify(media.title);
  const providers: TicketProvider[] = [];

  if (media.ticketUrl) {
    providers.push({
      name: "Paribu Cineverse",
      label: "Doğrudan seanslara git",
      url: media.ticketUrl,
      note: "Bu film için bulunan güncel vizyon satış sayfası."
    });
  } else {
    providers.push({
      name: "Biletinial",
      label: "Biletinial'da ara",
      url: `https://biletinial.com/tr-tr/sinema/${slug}`,
      note: "Şehir, salon ve seans seçimi Biletinial'da açılır."
    });
  }

  providers.push({
    name: "Paribu Cineverse",
    label: "Paribu Cineverse'te ara",
    url: `https://www.paribucineverse.com/arama?search=${encoded}`,
    note: "Paribu Cineverse salonları ve özel formatları kontrol et."
  });

  providers.push({
    name: "Google Maps",
    label: "Yakındaki salonları ara",
    url: `https://www.google.com/maps/search/${encoded}+sinema+bileti`,
    note: "Konumuna yakın salonları haritada karşılaştır."
  });

  return providers;
}

export function haversineKm(from: { lat: number; lng: number }, to: { lat: number; lng: number }) {
  const radius = 6371;
  const dLat = ((to.lat - from.lat) * Math.PI) / 180;
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const lat1 = (from.lat * Math.PI) / 180;
  const lat2 = (to.lat * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
