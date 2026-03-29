type SiteConfig = {
  site_slug: string;
  title_patterns: string[];
  content_tone: string;
};

type BusinessRecord = {
  name: string;
  category_normalized: string;
  address_locality: string;
  address_region: string;
  review_count?: number;
  rating?: number;
};

export async function generateCityPage(config: SiteConfig, businesses: BusinessRecord[]) {
  const first = businesses[0];
  if (!first) throw new Error("No businesses in scope");

  const title = config.title_patterns[0]
    .replace("{category}", first.category_normalized)
    .replace("{city}", first.address_locality)
    .replace("{region}", first.address_region);

  const promptInput = {
    tone: config.content_tone,
    city: first.address_locality,
    region: first.address_region,
    category: first.category_normalized,
    businesses,
  };

  return {
    title,
    promptInput,
    body: "Generated city page body would be created here from structured input.",
  };
}
