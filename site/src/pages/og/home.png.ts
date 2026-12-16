import type { APIRoute } from "astro"
import { homeCard } from "../../lib/og-card"

export const GET: APIRoute = async () => new Response(await homeCard(), { headers: { "Content-Type": "image/png" } })
