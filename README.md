# profiprofit-staging
## Diagnostic acceptance

From this repository root, set PP_ACCEPTANCE_STAGE_KEY to the publishable key of the isolated ffwhgvhdrsbyqcxtwris project. Prepare the exact application commit with:

    node prepare-diagnostics.mjs <path-to-tutor-finance-checkout> <full-source-SHA>

The script refreshes diagnostics from the Git snapshot. Existing route directories are reusable. Files outside the generated paths are preserved. Review the diff before committing with the staging branch. The published diagnostics/staging-build.json records the source SHA.
