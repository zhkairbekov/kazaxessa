import { NextResponse } from "next/server";
import { connection } from "next/server";
import { fetchFaceitProfile } from "@/lib/faceit";

export async function GET() {
  await connection();
  const profile = await fetchFaceitProfile();

  return NextResponse.json(profile, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
    },
  });
}
