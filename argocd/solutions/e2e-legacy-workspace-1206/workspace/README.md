# Legacy dev workspace test

GitOps-owned disposable workspace for dev onboarding validation. Uses the existing pinned generic image, public fixture checkout, a 1 GiB PVC and a leaf Application. HTTP readiness proves the repository dev process started. SSH is internal and public-key only. No cluster API token is mounted.

To stop, set Deployment replicas to 0 and commit to the fixture branch. To remove, withdraw the platform integration claim through the platform root and wait for finalization before deleting the fixture branch.
