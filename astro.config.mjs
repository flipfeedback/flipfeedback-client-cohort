// @ts-check
import { defineConfig } from "astro/config";

// Cohort Labs campaign site. Static output for S3 + CloudFront under
// cohort.flipfeedback.com (see flipfeedback-infra for hosting + DNS).
export default defineConfig({
  site: "https://cohort.flipfeedback.com",
  output: "static",
  build: {
    // Emit clean directory-style URLs (e.g. /thanks/ -> /thanks/index.html),
    // which map cleanly onto CloudFront default-root-object behaviour.
    format: "directory",
  },
  trailingSlash: "ignore",
});
