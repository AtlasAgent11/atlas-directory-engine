# Data Model

## Overview

The system relies on a normalized business entity model plus site-specific configuration and generation artifacts.

The goal is not to mirror every source exactly. The goal is to create a stable internal representation that can support content generation, publishing, filtering, and review.

## Core entities

### BusinessRecord
Represents a normalized local business.

Suggested fields:
- `id`
- `source`
- `source_id`
- `name`
- `normalized_name`
- `category_raw`
- `category_normalized`
- `website`
- `phone`
- `email_present` (boolean or tri-state)
- `address_locality`
- `address_region`
- `country_code`
- `lat`
- `lng`
- `review_count`
- `rating`
- `description_raw`
- `tags`
- `quality_score`
- `completeness_score`
- `canonical_key`
- `created_at`
- `updated_at`

### DuplicateCluster
Represents grouped business records believed to refer to the same entity.

Suggested fields:
- `cluster_id`
- `member_record_ids`
- `selected_primary_record_id`
- `confidence`
- `reasoning`

### SiteConfig
Defines how one directory site behaves.

Suggested fields:
- `site_slug`
- `site_name`
- `primary_niches`
- `supported_regions`
- `page_types`
- `content_tone`
- `title_patterns`
- `meta_patterns`
- `faq_style`
- `internal_linking_rules`
- `publish_thresholds`
- `schema_type`

### PagePlan
Defines a content artifact that should be generated.

Suggested fields:
- `page_id`
- `site_slug`
- `page_type`
- `target_slug`
- `title_hint`
- `entity_ids`
- `supporting_terms`
- `priority`
- `generation_status`

### PageArtifact
Represents generated output for a page.

Suggested fields:
- `artifact_id`
- `page_id`
- `title`
- `meta_description`
- `body_markdown`
- `faq_json`
- `schema_json`
- `internal_links_json`
- `generation_version`
- `review_status`

### GrowthHandoffRecord
Represents a safe downstream growth/export record.

Suggested fields:
- `id`
- `site_slug`
- `business_id`
- `reason_selected`
- `segment`
- `review_required`
- `outreach_ready`
- `notes`

## Data flow summary

```txt
Raw source record
  -> BusinessRecord
  -> DuplicateCluster (optional)
  -> PagePlan
  -> PageArtifact
  -> GrowthHandoffRecord (optional)
```

## Why this model works

It separates:
- source ingestion concerns
- entity cleanup concerns
- content generation concerns
- publishing concerns
- growth handoff concerns

That keeps the system extensible as new sources, niches, and sites are added.
