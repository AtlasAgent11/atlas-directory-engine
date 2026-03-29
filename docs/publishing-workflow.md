# Publishing Workflow

## Goal

Turn generated page artifacts into live site updates with minimal friction and clear review boundaries.

## Workflow

```txt
PagePlan
  -> Content Generation
  -> Validation
  -> Publish Package
  -> Review Queue (optional)
  -> Site Update
  -> Deployment Log
```

## Publish package contents
A publish package may include:
- slug
- title
- meta description
- content blocks
- FAQ data
- schema data
- related links
- source entity references
- generation metadata

## Modes

### Automatic mode
Used for low-risk, template-aligned updates.

Examples:
- refreshing derived metadata
- adding low-risk supporting pages
- updating internal links

### Review-required mode
Used for higher-risk changes.

Examples:
- large batch updates
- pages with thin or sparse entity support
- new niche launches
- pages flagged by quality checks

## Publishing concerns

The publishing layer should handle:
- site-specific formatting
- route generation
- changed-page detection
- publish timestamps
- rollback metadata where possible

## Logs and reporting
Every publish cycle should record:
- pages generated
- pages updated
- pages skipped
- validation failures
- review-required items

## Why this matters
Publishing is where a lot of automation systems become opaque. A clean publish workflow keeps the system safer and easier to operate as the number of sites grows.
