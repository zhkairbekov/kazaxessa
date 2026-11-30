import { connection } from "next/server";
import { fetchYouTubeVideos } from "@/lib/youtube";

export async function GET() {
  await connection();
  const data = await fetchYouTubeVideos();

  return Response.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
