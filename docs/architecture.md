# Architecture

## Overview

Atlas Directory Engine is organized as a pipeline of simple services and review checkpoints.

```txt
Discovery / Source Fetch
  -> Raw Record Store
  -> Normalization + Deduplication
  -> Enrichment
  -> Content Planning
  -> Content Generation
  -> Publishing Package Assembly
  -> Site Deployment / Update
  -> Reporting + Growth Handoff
```

The system is designed around a practical principle: keep each stage inspectable, replayable, and easy to improve independently.

## Core layers

### 1. Discovery and source fetch
The discovery layer collects candidate local-business records from public map/search-style sources and other structured public inputs.

Responsibilities:
- source-specific fetchers or importers
- raw capture for replay/debugging
- stable source identifiers where available
- timestamping and provenance tracking

Outputs:
- raw business records
- source metadata
- fetch events

### 2. Raw record store
Raw inputs are stored before heavy transformation.

Why:
- parsers improve over time
- source formats drift
- debugging requires original payloads
- replaying is cheaper than re-fetching everything

Example stored information:
- source payloads
- raw HTML fragments
- timestamps
- source URLs
- discovered identifiers

### 3. Normalization and deduplication
Raw records are transformed into a common schema.

Responsibilities:
- field normalization
- canonical URL cleanup
- phone normalization
- city / region cleanup
- category remapping
- duplicate detection and clustering
- confidence annotations

Outputs:
- normalized business entities
- duplicate clusters
- data quality scores

### 4. Enrichment
Normalization creates a stable base. Enrichment adds derived value.

Examples:
- inferred niche tags
- quality score
- website presence signal
- likely service-area model
- content-worthiness score
- outreach-worthiness score

This stage can mix deterministic rules with selective LLM assistance when classification is ambiguous.

### 5. Content planning
The planner determines what content should exist for a given site and dataset.

Examples:
- city pages
- category pages
- city x category pages
- FAQ expansions
- business profile summaries
- comparison or supporting pages

Inputs:
- site config
- normalized entities
- niche rules
- page-generation thresholds

Outputs:
- page plans
- generation jobs
- internal link targets

### 6. Content generation
The content generation layer converts structured inputs into publishable artifacts.

Typical outputs:
- H1 / title variants
- intros and explanatory copy
- structured business summaries
- FAQ sections
- meta descriptions
- internal link modules
- schema-ready JSON payloads

LLMs are most useful here for:
- synthesizing natural language from structured inputs
- maintaining tone across sites
- drafting long-form explanatory content

Deterministic code is preferred for:
- schema structure
- slug generation
- canonicalization
- internal link calculations
- thresholding and validation

### 7. Publishing package assembly
Each page is assembled into a package that can be handed to a site-specific publishing layer.

Package components may include:
- slug
- title
- meta description
- main body blocks
- FAQ blocks
- schema markup
- related links
- record references

### 8. Deployment / update
The publishing layer applies packaged outputs to one or more directory sites.

Responsibilities:
- site-specific formatting
- update detection
- changed-page publishing
- batch jobs
- artifact storage
- deploy logs

### 9. Reporting and growth handoff
The final stage summarizes what changed and prepares safe downstream handoffs.

Examples:
- pages generated today
- entity coverage by city/niche
- records requiring review
- candidate business lists for follow-up
- operator-reviewed exports for growth workflows

## Service boundaries

A practical service split:

```txt
services/
  discoverer
  normalizer
  deduper
  enricher
  planner
  generator
  publisher
  reporter
```

These can live in one repo and even one runtime in an MVP. The key is logical separation, not early microservices.

## Design choices

### Keep raw + normalized data
This makes parser upgrades and debugging far easier.

### Prefer replayable jobs
If a prompt or template improves, it should be possible to re-run generation without rediscovery.

### Separate generation from publishing
Drafting content and publishing content should not be tightly coupled.

### Add review gates before risky actions
External or sensitive steps should be deliberate.

## Review boundaries

Human review is recommended for:
- large batch publication changes
- changes to niche rules
- campaign/export approvals
- any sensitive external outreach
- ambiguous business classification edge cases

## Operational benefits

This architecture supports:
- portfolio-scale site operations
- repeatable content output
- lower marginal cost per site
- cleaner debugging
- safer operator oversight
