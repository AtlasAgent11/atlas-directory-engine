# Content Generation

## Purpose

The content generation layer converts structured business and location data into useful directory pages.

The emphasis is on repeatable, structured, site-aware content rather than one-off freeform copy generation.

## Typical content outputs

- city landing pages
- city x category pages
- niche pages
- business profile summaries
- FAQ blocks
- titles and meta descriptions
- internal link suggestions
- schema-ready structured data

## Inputs

The generator typically uses:
- normalized business records
- page type
- site configuration
- location context
- niche context
- relevant nearby/internal pages
- templating rules

## Output philosophy

Good directory content should:
- answer the user’s immediate intent quickly
- stay grounded in structured data
- avoid generic filler
- maintain consistent formatting
- be easy to validate and regenerate

## Suggested generation flow

### 1. Assemble structured context
Prepare a compact input object:
- location
- niche
- top entities in scope
- site tone
- title patterns
- FAQ style
- internal links

### 2. Build deterministic skeleton
Before using an LLM, define structure:
- title
- intro block
- how-to-choose section
- directory highlights
- FAQ section
- related links

### 3. Generate natural-language sections
Use prompt templates to draft sections that benefit from synthesis.

Examples:
- city intro
- category explainer
- FAQ answers
- supporting comparison notes

### 4. Post-process and validate
Validate:
- title length
- meta description length
- duplicate phrase checks
- banned filler phrases
- required headings present
- schema block valid JSON

## Example page shape

```txt
H1
Short intro
Why this category matters in this location
What to look for when choosing a provider
Directory entries or summary block
FAQ
Related pages
Schema block
```

## Where LLMs help most

LLMs are most useful for:
- turning structured facts into readable copy
- adapting tone across niches
- generating varied FAQs
- summarizing entity sets cleanly

## Where deterministic logic should dominate

Use code, not LLMs, for:
- slugs
- canonical URLs
- dedupe checks
- internal link graph calculation
- schema formatting
- thresholds and inclusion rules
- basic metadata assembly

## Prompt design principles

Prompts should:
- be site-aware
- be explicit about structure
- discourage fluff
- prefer factual grounding from input data
- preserve editorial consistency

## Quality checks

Recommended checks before publication:
- no empty sections
- no hallucinated business facts
- no invented contact details
- no location mismatch
- no broken internal links
- no duplicate FAQ questions on the same page

## Regeneration strategy

Pages should be regenerable when:
- templates improve
- prompts improve
- entity sets change
- site configuration changes
- internal link graph changes

## Outcome

The result is a content layer that is scalable, inspectable, and well-suited to multi-site directory operations.
