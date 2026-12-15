import catalog from "virtual:catalog"
import { routeHref, routesOf } from "../lib/routes"

// One URL per page. Pages that repeat a word under a track point to its All words page, so they are left out.
export function GET({ site }: { site: URL }) {
  const urls = routesOf(catalog).filter(info => info.canonical === info.route).map(info => `  <url><loc>${new URL(routeHref(info.route), site)}</loc></url>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml" },
  })
}
