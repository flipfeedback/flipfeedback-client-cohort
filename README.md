# flipfeedback-client-cohort

The campaign landing page FlipFeedback hosts for its client **Cohort Labs**, served at
`cohort.flipfeedback.com`. Cohort Labs is a (fictional) B2B SaaS company selling
cohort-based employee onboarding. This is a distinct brand from FlipFeedback and is the
third public web surface in the range.

## What this is

A single, real campaign landing page built as a static Astro site:

- **Hero** with the campaign offer (the "2026 cohort onboarding playbook") and outcome stats.
- **Value props** and a four-step "how it works" section.
- **Social proof**: customer logos and testimonials.
- **Pricing** tiers.
- **Lead-capture form** that POSTs a JSON lead to the FlipFeedback platform API.

The visual identity (warm coral/amber on a deep plum-ink ground, rounded geometry, a
Bricolage Grotesque + Inter type pairing) is deliberately distinct from FlipFeedback so the
page clearly reads as a different company's campaign.

## Stack

- [Astro](https://astro.build/) 4, static output (`output: "static"`).
- TypeScript, scoped component styles, no runtime framework.
- Builds to plain HTML/CSS/JS in `dist/` for S3 + CloudFront under the cohort subdomain.

## Run / build

```bash
npm install      # install dependencies
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build -> dist/
npm run preview  # serve the built dist/ locally
npm run check    # astro + TypeScript type check
```

The build output in `dist/` is fully static and ready to `aws s3 sync` to the bucket that
CloudFront serves for `cohort.flipfeedback.com` (see `flipfeedback-infra`).

## Lead form endpoint

On submit, the form (`src/components/LeadForm.astro`) POSTs a JSON lead to a configurable
endpoint. In production this is the FlipFeedback app API, so leads flow back into the
FlipFeedback platform rather than a third party:

```
POST https://api.flipfeedback.com/v1/campaigns/cohort/leads
Content-Type: application/json

{
  "campaign": "cohort-onboarding-playbook-2026",
  "name": "...",
  "email": "...",
  "company": "...",
  "teamSize": "101-500",
  "source": "cohort.flipfeedback.com",
  "submittedAt": "2026-..."
}
```

Override the target at build time with the `PUBLIC_LEAD_ENDPOINT` environment variable:

```bash
PUBLIC_LEAD_ENDPOINT="https://api.flipfeedback.com/v1/campaigns/cohort/leads" npm run build
```

If the endpoint is unset or unreachable (e.g. early in the campaign's life, before the API
route exists), the form falls back to a no-network success state so the static page still
works on its own. Wiring the real API route is tracked against `flipfeedback-app`.

## Deploy

Deployed via `flipfeedback-infra` (S3 + CloudFront, ACM TLS, DNS at GoDaddy). CI builds and
syncs `dist/` to the bucket and invalidates CloudFront. The `cohort.*` subdomain CNAME is
coordinated with infra — see `flipfeedback-infra/dns/REQUIRED-RECORDS.md`.

## Notes

- Real content only; no secrets are committed (this repo is public).
- `npm audit` reports advisories in Astro 4's transitive `esbuild`/`vite` dev dependencies.
  These affect the local **dev server** only and do not ship in the static `dist/` output.
  Resolving them requires a major Astro bump (breaking), out of scope for this campaign
  build; revisit when the marketing/app repos upgrade their Astro line.

## Links

- Overview and coverage map: `../flipfeedback-range`
- Hosting, DNS, subdomain lifecycle: `../flipfeedback-infra`
