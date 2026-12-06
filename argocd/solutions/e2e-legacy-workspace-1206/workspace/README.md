# Legacy dev workspace test

GitOps-owned disposable workspace for dev onboarding validation. Uses the existing pinned generic image, public fixture checkout, a 1 GiB PVC and a leaf Application. HTTP readiness proves the repository dev process started. SSH is internal and public-key only. No cluster API token is mounted.

To stop, set Deployment replicas to 0 and commit to the fixture branch. To remove, withdraw the platform integration claim through the platform root and wait for finalization before deleting the fixture branch.

Image source: legacy platform commit `a812578ce7d3ad4bbcfbe3c2142b54c0b9f12d35` (public-key SSH and persistent checkout fixes), pinned by immutable digest. The checkout survives image/pod replacement; refresh it explicitly with `git pull --ff-only`.
