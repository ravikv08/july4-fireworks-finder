export function haversineMiles(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export type ZipLocation = {
  zip: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
};

// Uses the free, key-less Zippopotam.us API to turn a US ZIP into coordinates.
export async function geocodeZip(zip: string): Promise<ZipLocation | null> {
  const clean = zip.trim();
  if (!/^\d{5}$/.test(clean)) return null;
  try {
    const res = await fetch(`https://api.zippopotam.us/us/${clean}`, {
      // Cache aggressively — ZIP centroids never change.
      next: { revalidate: 60 * 60 * 24 * 30 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      places: { latitude: string; longitude: string; "place name": string; "state abbreviation": string }[];
    };
    const place = data.places?.[0];
    if (!place) return null;
    return {
      zip: clean,
      city: place["place name"],
      state: place["state abbreviation"],
      lat: parseFloat(place.latitude),
      lng: parseFloat(place.longitude),
    };
  } catch {
    return null;
  }
}

export function googleDirectionsUrl(lat: number, lng: number, label?: string): string {
  const dest = label ? `${encodeURIComponent(label)}` : `${lat},${lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=&travelmode=driving&dir_action=navigate&query=${dest}`;
}
