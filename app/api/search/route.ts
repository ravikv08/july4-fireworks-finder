import { NextRequest, NextResponse } from "next/server";
import { SHOWS } from "@/data/fireworks";
import { geocodeZip, haversineMiles } from "@/lib/geo";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const zip = req.nextUrl.searchParams.get("zip") ?? "";
  const location = await geocodeZip(zip);

  if (!location) {
    return NextResponse.json(
      { error: "Enter a valid 5-digit US ZIP code." },
      { status: 400 }
    );
  }

  const results = SHOWS.map((show) => ({
    ...show,
    distanceMiles: Math.round(
      haversineMiles(location.lat, location.lng, show.lat, show.lng) * 10
    ) / 10,
  }))
    .sort((a, b) => a.distanceMiles - b.distanceMiles)
    .slice(0, 12);

  return NextResponse.json({ location, results });
}
