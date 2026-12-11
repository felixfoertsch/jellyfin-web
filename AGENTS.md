# Agent Instructions

- deploy: experimental — commit to `patch-queue`, push, wait for the workflow to publish `:edge` for that exact commit, update the `jellyfin-web` service with the deployment command in the private dotfiles, then verify the running image and its health.
- Never edit `main`: the workflow generates it. Client changes are patches listed in `.downstream/series`; see `.downstream/README.md`.
- Never submit our patches upstream or suggest it: Jellyfin does not accept AI-written code.
- Name our branch `main`, our rolling channel `edge` and the release alias `latest`. `master` is only upstream's branch name.
