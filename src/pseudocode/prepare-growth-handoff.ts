type BusinessRecord = {
  id: string;
  website?: string;
  category_normalized: string;
  completeness_score?: number;
};

export function prepareGrowthHandoff(records: BusinessRecord[]) {
  return records
    .filter((record) => (record.completeness_score || 0) >= 0.7)
    .map((record) => ({
      business_id: record.id,
      segment: record.website ? "website-present" : "website-missing",
      review_required: true,
      outreach_ready: false,
      reason_selected: `Qualified ${record.category_normalized} record above completeness threshold`,
    }));
}
