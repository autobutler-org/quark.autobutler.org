---
title: Versions and release notes
description: See which Quark version you run, turn on automatic updates, and find the release notes
navigation:
  title: Versions
  order: 4
---

# Versions and release notes

This page describes **Quark v0.73.0**. Some other pages still describe v0.70.0. If your Quark runs a different
version, some screens may not match what you read here.

Quark gets new versions every so often. Each one fixes problems or adds features. This page shows you how to see which
version you have, how to get a newer one, and what changed.

## How to use it

### See which version you run

There are two versions to know about: your Quark itself, and the app you use to reach it. They come from the same
releases, but they can drift apart. For example, your Quark may have been updated while a phone app has not.

1. Open **Settings** from the app menu.
2. Admins: open **Updates and maintenance**. Your Quark's version shows under **Quark version (installed)**.
3. Open **About**. Your app's version reads **App version:** followed by a number.

### Read what changed

- On **Settings → Updates and maintenance**, tap **What's in this release** to see what changed in your Quark's
  version.
- On **Settings → About**, tap **App version** to see the same for your app.

### Turn on automatic updates

A Quark device can update itself. This is off until an admin turns it on.

1. Open **Settings → Updates and maintenance**, then **Automatic updates**.
2. Under **Schedule**, turn on **Automatic updates**.
3. Pick a **Quiet time**, an hour when nobody is usually using Quark. It starts at 3:00 AM.

Once a day, in that hour, Quark looks for a new version and downloads it. If someone is uploading or a backup is
running, it waits. If it is still busy after half an hour, it tries again the next day.

To look right now, tap **Check for updates** on the same screen. This works with automatic updates off too. **Postpone
for now** stops a check that is waiting or running.

### Finish an update

A downloaded update shows as **Update ready**. It takes over the next time the whole device starts up. Quark never
restarts the device until an admin asks it to.

1. Pick a time when nobody is using Quark, and nothing is uploading or backing up.
2. Open **Settings → Updates and maintenance**, then **Automatic updates**.
3. Tap **Restart device**. It only shows while an update is waiting.
4. Read the warning, then tap **Restart device** again to confirm.

The whole device turns off and back on. Nobody can use Quark for a few minutes, and anything in progress, like an upload
or a backup, stops. Leave it plugged in. The screen says **Restarting the device**, and changes when Quark is back.

If Quark isn't back after 10 minutes, the screen says "The device hasn't finished restarting. Check that it's plugged in
and turned on, then reload this page."

Turning the device off and on again by hand finishes the update too. Do that if your Quark is older than v0.73.0, which
has no **Restart device** button. **Restart Quark** is a different button. It restarts only the Quark app, so it does not
finish an update.

If the new version does not start properly, the device goes back to the version you had, and the screen says **Returned
to previous version**. Your files are not part of the update. Quark skips that version and waits for a newer one.

### If the screen says Managed outside Quark

Automatic updates work on Quark devices, except the ones that show Quark on an attached screen. Anywhere else, the
screen says **Managed outside Quark**. If you run Quark in a container, you update it by [replacing the container
image](/docs/nerd-notes/self-hosting#updates-in-a-container).

### What an update check contacts

A check downloads from our release server, which uses an outside content delivery network (CDN). With automatic updates
off, that only happens when an admin taps **Check for updates**. The
[Security Guide](/docs/help/security-guide#network-security) covers what else Quark contacts.

## About release notes

Release notes live on [GitHub Releases](https://github.com/autobutler-org/quark/releases), with one page per version.
Each page lists the changes since the last release, one line each, with a link to the change. The list is written for
the people who build Quark, so expect some technical words. This site does not keep a separate "what's new" page.

If a release turns out to have a serious bug, it is pulled from the release pages. The fix arrives as a newer
version.

## What's inside your build

**Settings → About** also has a **Software Bill of Materials**. It lists every part your app and your Quark are built
from, each with its version, under **Flutter dependencies** and **Go dependencies**. It is read from the build you are
actually running, so you can check what is on your own Quark instead of taking our word for it. The source code is
public at [github.com/autobutler-org/quark](https://github.com/autobutler-org/quark).

A version built by hand from the source code reads **Development build** instead of a number, and has no release notes
link.

## Related

- [Settings](/docs/settings#updates): the rest of the Settings screens
- [Getting Started](/docs/start/getting-started#updates): updates in the first-run guide

## Nerd Notes

Checked against the quark v0.73.0 source, not on a device. The version card is in
`lib/widgets/settings/settings_updates_tab.dart` and still carries the line **OS and Quark updates are managed by
NixOS.** The update screen is `lib/pages/updates_page.dart`, at `/settings/maintenance/updates`, admins only.
`/settings/updates` redirects to `/settings/maintenance`.

**How a device updates.** Quark devices run NixOS. Quark's scheduler (`internal/system/updates.go`) starts
`quark-ota-update.service` over D-Bus. That unit (`nix/modules/ota.nix`):

1. Downloads `latest.json` and `latest.json.sig` for its board from
   `https://quark.releases.autobutler.org/nixos/boards/<board>/`, and checks the Ed25519 signature with
   `ssh-keygen -Y verify`.
2. Copies the new system from `https://quark.releases.autobutler.org/nixos/cache`. Nix refuses any part without a
   signature from the trusted cache key. Only the parts the device does not already have are downloaded.
3. Sets the new system to start at the next boot. `autoReboot` is off by default, so nothing reboots the device until an
   admin taps **Restart device**.

**Restart device** reboots through `systemd-logind` over D-Bus. A polkit rule in the same module lets the `quark` user
reboot, and does not let it power the device off.

After that boot, `quark-ota-healthcheck.service` waits up to 120 seconds for Quark and its database to answer. If they
don't, it restores the previous system, reboots, and records the failed one so it is not tried again. The state files
are in `/var/lib/quark/ota/`.

The release workflow publishes updates for two boards, `odroidn2` and `rpi4b`. The desktop images have updates turned
off. After a failed check, scheduled checks wait 24 hours, then 48, then 96, then 7 days.

**Tags and releases.** Each release is a tag like `v0.73.0`. Pushing a tag runs GoReleaser, which builds and uploads
the release to GitHub Releases (`docs/release.md`). The notes are GitHub's generated "What's Changed" list. `docs:`
and `test:` commits are left out (`.goreleaser.yaml`).

**API.** Paths are relative to `/api/v0`. All need a signed-in user.

- `GET /version` returns `semver`, `gitCommit`, `goVersion`, `buildDate`, `multiInstance` and `updatesDisabled`. A
  development build sends `"NOSEMVER"` as `semver`. A release stamps only the version, so it sends
  `"gitCommit":"NOCOMMIT"` and an empty `buildDate`.
- `GET /sbom` returns the Go dependency list shown on **Settings → About**.
- `GET /updates/status` (admin) returns `available`, `enabled`, `quietHour`, `state`, `message`, `installedVersion`, and,
  when they apply, `stagedVersion`, `lastCheckedAt` and `nextRetryAt`.
- `PUT /updates/settings` (admin) takes `{"enabled": true, "quietHour": 3}`. The hour is 0 to 23, in the Quark's local
  time.
- `POST /updates/check` (admin) queues a check and answers 202 with a `jobId`. The settings and check routes answer 409
  where updates aren't available, and the check route also does while one is already running.
- `POST /updates/restart-device` (admin, since v0.73.0) reboots the whole device and answers 202. It takes no body. It
  answers 409 where updates aren't available, when no update is waiting, and while a check is running. Afterward,
  `state` in `GET /updates/status` is `up_to_date`, or `rolled_back` if the new version did not start properly.

```bash
curl -s http://<your-quark>/api/v0/version -H "Authorization: Bearer $TOKEN"
```

**On the box.** On a release, `quark version` prints just the number, such as `0.73.0`. `@commit` and the build date
are added only on a build that stamps them. A development build prints only the commit.
