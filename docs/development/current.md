# Current development status

Public handoff for the SkillDock project. Read this with the latest Git commit, CI result and the referenced verification record. The checkout and CI identify the current revision.

## Delivered in 0.6.1

Concurrent update hooks wait for the release cache. Interrupted checks can recover abandoned locks. The doctor reports the latest hook command result per client and destination.

## Delivered in 0.6.0

- Property recovery and the private Property Hub share a snapshot validator. Optional property and listing IDs preserve distinct relistings while old snapshots remain readable.
- The installed Hub workflows can capture a local Git baseline, compare selected files and verify published bytes. Verify private repository identity and permissions through the authorized connection before using the helper.
- The updater distinguishes configured plugin ownership from standalone installation. Help and version diagnostics are available from the current release.
- English-first examples and the developer handoff are available in the public checkout. See [usage examples](../examples/prompts.md) and [validation](../validation.md).

## Next verification

Try a new session in each host with a supplied-input help request and a real user-approved private sync. Add results to the validation record with the tested revision. Keep private draft contents, access settings and transcripts in their authorized locations.
