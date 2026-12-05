import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { getPublishedSegmentos } from "./config/segmentos";
import { getSiteUrl } from "./lib/site";

function getStaticRoutes(dir: string, baseRoute = ""): { route: string; file: string }[] {
  const routes: { route: string; file: string }[] = [];
  const ignoreDirs = ["api", "components", "config", "lib"];
  const folderName = path.basename(dir);

  if (ignoreDirs.includes(folderName)) {
    return [];
  }

  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      const isRouteGroup = file.startsWith("(") && file.endsWith(")");
      const nextBaseRoute = isRouteGroup ? baseRoute : `${baseRoute}/${file}`;
      routes.push(...getStaticRoutes(fullPath, nextBaseRoute));
    } else if (file.match(/^page\.(tsx|ts|jsx|js)$/)) {
      if (!baseRoute.includes("[") && !baseRoute.includes("]")) {
        routes.push({
          route: baseRoute === "" ? "/" : baseRoute,
          file: fullPath,
        });
      }
    }
  }

  return routes;
}

const SITEMAP_EXCLUDED = new Set(["/teste-gratis/sucesso"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const appDirectory = path.join(process.cwd(), "app");
  const staticPaths = getStaticRoutes(appDirectory).filter(
    (entry) => !SITEMAP_EXCLUDED.has(entry.route)
  );

  const routes = staticPaths.map((entry) => ({
    url: `${baseUrl}${entry.route === "/" ? "" : entry.route}`,
    lastModified: fs.statSync(entry.file).mtime,
    changeFrequency: "monthly" as const,
    priority: entry.route === "/" ? 1.0 : 0.8,
  }));

  const segmentosFile = path.join(process.cwd(), "app/config/segmentos.ts");
  const segmentosModified = fs.statSync(segmentosFile).mtime;

  const segmentoRoutes = getPublishedSegmentos().map((segmento) => ({
    url: `${baseUrl}/segmentos/${segmento.slug}`,
    lastModified: segmentosModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...segmentoRoutes];
}
