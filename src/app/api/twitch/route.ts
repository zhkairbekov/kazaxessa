import { connection } from "next/server";
import { fetchTwitchLiveStatus } from "@/lib/twitch";

export async function GET() {
  await connection();
  const data = await fetchTwitchLiveStatus();

  return Response.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=45, stale-while-revalidate=60",
    },
  });
}
