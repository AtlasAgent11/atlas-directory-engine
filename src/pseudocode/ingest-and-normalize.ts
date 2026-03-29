type RawRecord = Record<string, unknown>;

type BusinessRecord = {
  id: string;
  source: string;
  name: string;
  normalized_name: string;
  category_normalized: string;
  address_locality: string;
  address_region: string;
  country_code: string;
  canonical_key: string;
};

export async function ingestAndNormalize(rawRecords: RawRecord[]): Promise<BusinessRecord[]> {
  const normalized: BusinessRecord[] = [];

  for (const raw of rawRecords) {
    const name = String(raw.name || "").trim();
    const locality = String(raw.address_locality || "").trim();
    const region = String(raw.address_region || "").trim();
    const category = normalizeCategory(String(raw.category_raw || ""));

    normalized.push({
      id: crypto.randomUUID(),
      source: String(raw.source || "unknown"),
      name,
      normalized_name: name.toLowerCase(),
      category_normalized: category,
      address_locality: locality,
      address_region: region,
      country_code: String(raw.country_code || ""),
      canonical_key: `${name.toLowerCase()}|${locality.toLowerCase()}|${region.toLowerCase()}`,
    });
  }

  return dedupe(normalized);
}

function normalizeCategory(input: string): string {
  const value = input.toLowerCase();
  if (value.includes("solar")) return "solar";
  if (value.includes("roof")) return "contractor";
  return "other";
}

function dedupe(records: BusinessRecord[]): BusinessRecord[] {
  const seen = new Map<string, BusinessRecord>();
  for (const record of records) {
    if (!seen.has(record.canonical_key)) seen.set(record.canonical_key, record);
  }
  return [...seen.values()];
}
