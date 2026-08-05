import { MetadataRoute } from "next";
import { headers } from "next/headers";

const routes = [
  "",
  "/products",
  "/solutions",
  "/platform",
  "/docs",
  "/partners",
  "/about",
  "/support",
  "/blog",
  "/early-access",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const domain = headersList.get("host") as string;
  const protocol = "https";

  return routes.map((path) => ({
    url: `${protocol}://${domain}${path}`,
    lastModified: new Date(),
  }));
}
