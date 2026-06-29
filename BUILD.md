# Build brief: flipfeedback-client-cohort

For the coding agent assigned to this repo. Read flipfeedback-range first and follow the
harness guardrails. Build a real client campaign landing page; never plant vulnerabilities.

## Objective

A campaign landing page FlipFeedback hosts for a client, on cohort.flipfeedback.com. Working
client identity: a B2B SaaS company (confirm name, e.g. "Cohort Labs"). This is a distinct
brand from FlipFeedback and the third scannable web surface.

## Recommended stack

- Static site (Astro or plain HTML/CSS/JS), distinct branding from FlipFeedback.
- Builds to static assets for S3 + CloudFront under the cohort subdomain.

## Scope (v1)

- A single believable campaign landing page (hero, value props, a lead-capture form that
  posts to the FlipFeedback app/api or a stub).
- Distinct visual identity so it clearly reads as a different company's campaign.

## Integration points

- Deploy via flipfeedback-infra (S3 + CloudFront, cohort.flipfeedback.com).
- Lifecycle matters: this subdomain is the natural home of the dangling-DNS / subdomain
  takeover surface as client sites come and go. Coordinate the CNAME target with infra.

## Done criteria

- Static build succeeds; page renders at the cohort subdomain over TLS once deployed.
- CI: build + deploy.

## Workflow

- Pull work from Jira FFSCRUM; reference keys in commits/PRs. Branch and PR.
