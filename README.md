# flipfeedback-client-cohort

The one hosted client campaign site that FlipFeedback runs for a customer.

## What this is

A campaign landing page that FlipFeedback hosts on a subdomain for a client. Working
client identity: a B2B SaaS company, name to confirm (example "Cohort Labs"). This is the
third web surface the range presents, distinct from the corporate site and the app, and it
represents the kind of work FlipFeedback does for its customers.

## What it maps to

Detection surface: web-security and, importantly, dangling-DNS / subdomain takeover. Client
campaign sites are created and torn down on FlipFeedback subdomains; a CNAME that outlives
the resource it pointed at is a highly plausible organic path to a subdomain-takeover
finding (target Med-High). See the coverage map in flipfeedback-range.

## Current state: STUB

No site yet. This README is the signpost.

## Direction to flesh out

A simple campaign landing page hosted on a FlipFeedback subdomain, tied to a (fictional)
client. The lifecycle matters as much as the page: standing it up, pointing a subdomain at
a hosted resource, and later tearing the resource down are what naturally produce the
dangling-DNS surface over the life of the range.

## Open questions (v1 section 8)

- Approve the client identity and name (working name "Cohort Labs").
- Decide the hosting target (the SaaS resource the subdomain CNAMEs to) in
  flipfeedback-infra, since that choice is what makes a future dangling record plausible.

## Links

- Overview and coverage map: ../flipfeedback-range
- DNS, subdomain, hosting: ../flipfeedback-infra
