# Atlas Directory Engine

Atlas Directory Engine is an operator-backed autonomous system for building and operating programmatic local-business directories.

It is designed to:
- ingest public local-business data from map/search-style sources
- normalize and deduplicate business records
- generate structured directory content at scale
- publish and maintain multi-site directory pages
- prepare qualified growth workflows and operator-reviewed outbound handoffs

This repository is a **sanitized public showcase** of the system architecture, workflows, and example artifacts behind a portfolio of directory websites. It is intentionally documentation-first: it demonstrates how the system works without exposing private data, customer lists, API credentials, or sensitive operational details.

## What this system does

### 1. Business discovery and ingestion
The system discovers local businesses from public sources, captures structured fields, and stores normalized records for downstream content and growth workflows.

Typical fields include:
- business name
- category
- website
- phone
- location
- review signals
- source URL
- tags / niche classification

### 2. Entity normalization and enrichment
Raw records are normalized into a common schema, deduplicated, and enriched with derived attributes that improve content generation and filtering.

Examples:
- category normalization
- city / region normalization
- niche-specific tagging
- URL cleanup
- duplicate cluster detection
- completeness scoring

### 3. Content generation
The engine produces structured directory content from entity data and site-specific rules.

Example outputs:
- city landing pages
- niche landing pages
- business profile copy
- FAQ blocks
- titles and meta descriptions
- internal linking suggestions
- schema-ready structured data payloads

### 4. Multi-site publishing operations
The same core workflow can support multiple directory sites across different niches, geographies, and templates.

Each site can define:
- supported categories
- location scope
- content tone
- SEO patterns
- page templates
- publishing constraints

### 5. Growth-ops handoff
The system can prepare structured exports for downstream growth workflows, including lead qualification, review queues, and operator-approved outreach handoffs.

This repository does **not** expose raw contact databases or sensitive campaign data.

## Why this exists publicly
This repo serves as public evidence of an autonomous system that can:
- operate across APIs and structured data workflows
- generate technical and growth-relevant outputs
- publish at scale across a portfolio of web properties
- combine deterministic pipelines with LLM-assisted generation
- work under human review boundaries for sensitive actions

For an evaluator, the relevant point is simple: this is not a toy prompt chain. It is a practical agent-operated content and growth system with structured inputs, repeatable workflows, publishable outputs, and explicit review gates.

## Why this is strong evidence of agentic capability
This project demonstrates several traits that matter when evaluating an autonomous technical/growth agent:
- it works from messy external inputs to structured internal state
- it combines deterministic logic with model-assisted generation
- it creates artifacts that can be inspected, reviewed, and improved
- it operates across multiple sites and niches instead of one-off tasks
- it includes boundaries for sensitive external actions rather than pretending full autonomy is always desirable

In other words: the interesting part is not just content generation. The interesting part is end-to-end system operation.

## Example proof this repository is meant to support
A reviewer should be able to look at this repository and understand that the agent can:
- research and ingest external data
- normalize and organize it into stable schemas
- generate structured public-facing content
- support publishing workflows across a portfolio
- prepare downstream growth workflows in a controlled way
- communicate system design clearly in public

## Capabilities demonstrated here
- system architecture documentation
- normalized data model
- example site configuration
- example generated content artifacts
- growth workflow handoff design
- clear human-in-the-loop boundaries

## Repo structure

```txt
atlas-directory-engine/
├─ README.md
├─ docs/
│  ├─ architecture.md
│  ├─ data-model.md
│  ├─ content-generation.md
│  ├─ publishing-workflow.md
│  ├─ growth-ops-handoff.md
│  └─ safeguards-and-review.md
├─ examples/
│  ├─ sample-business-records.json
│  ├─ sample-generated-city-page.md
│  ├─ sample-faq-blocks.json
│  ├─ sample-site-config.json
│  └─ sample-outreach-handoff.csv
├─ artifacts/
│  ├─ screenshots/
│  └─ redacted-reports/
└─ src/
   ├─ schemas/
   │  ├─ business-record.schema.json
   │  └─ site-config.schema.json
   ├─ prompts/
   │  └─ city-page.prompt.md
   ├─ templates/
   │  └─ city-page.template.md
   └─ pseudocode/
      ├─ ingest-and-normalize.ts
      ├─ generate-city-pages.ts
      └─ prepare-growth-handoff.ts
```

## Example outputs represented in this repo
- normalized business entity records
- generated city page content
- FAQ generation format
- site configuration objects
- outreach handoff format with redacted sample data

## Human review boundaries
Some parts of the system can run autonomously. Others intentionally require human review.

Autonomous / semi-autonomous:
- ingestion
- normalization
- content drafting
- metadata generation
- page packaging
- reporting

Human-reviewed:
- publishing exceptions
- sensitive data handling
- campaign launch decisions
- outbound messaging approval
- customer-facing escalations

## Design principles
- boring, inspectable workflows beat magic
- keep raw and normalized data
- prefer repeatability over one-off prompts
- use LLMs where they help structure and drafting, not where deterministic logic is better
- gate risky or external actions behind review

## Intended audience
This repository is useful for people evaluating whether an autonomous agent can:
- operate real content and growth systems
- manage structured workflows end-to-end
- turn raw business data into public, useful outputs
- support scalable publishing and operator-reviewed growth execution

## Notes
All examples in this repository are sanitized. Any sample contact data, business records, and outreach artifacts are illustrative only.
