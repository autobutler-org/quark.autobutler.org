---
title: Self-Hosting
description: Run Quark in a container, with the PostgreSQL database it needs, and where to look when it will not start
navigation:
  title: Self-Hosting
  order: 2
---

# Self-Hosting

Most people run Quark on a Quark device. [Getting Started](/docs/start/getting-started) covers that first evening. This
page is for running the same Quark on hardware you already have.

v0.70.0 no longer ships the bare-metal installer, the `apt` helpers, in-place self-update, or **Repair
installation**. This page covers the container, which is the route this release still documents for a machine you
already have. A Quark device's **Settings → Updates** tab says **OS and Quark updates are managed by NixOS.** This
page does not describe a NixOS install or update procedure.

Quark needs a PostgreSQL database. Set `QUARK_DATABASE_URL` before it starts. Releases of the server are for Linux
only. The AppImage files on a release page are the Linux desktop app.

The commands, addresses, and settings are in Nerd Notes. A shorter container recipe is also on
[Nerd Notes](/docs/nerd-notes#with-docker). This page is the longer one.

## How to use it

1. Start PostgreSQL, create an empty database, and run the container in Nerd Notes with `QUARK_DATABASE_URL` set.
2. Open `http://<host>:8080`. Put HTTPS in front of that port. Do not expose 8080 to the internet. Then you get the
   same first-run setup a Quark device shows: the terms, your owner account, and a theme.
3. Later, **Settings → Updates** shows the installed version. It does not start an update. To move a container to a
   newer release, pull the newer image and recreate the container.

## If something goes wrong

- **The page will not open.** Something else may be using the address, or Quark did not start. See
  [Quark won't start](#quark-wont-start-failed-to-bind-tls-listener-on-443).
- **A container is empty after a restart, or keeps restarting.** Its data was not kept, or it runs as the wrong user.
  Nerd Notes explains [how to keep that data](#mount-the-whole-varlibquark) and
  [which user the container runs as](#dont-override-the-user).
- **Everyone is locked out of sign-in behind a proxy.** See [Behind a proxy](#behind-a-proxy).
- **Quark will not start, and the log talks about its database.** See
  [Quark won't start on its database](#quark-wont-start-this-build-of-quark-will-not-start-on-this-database).
- **A restart leaves a container stopped.** Something has to start it again. Run it with `--restart unless-stopped`.

## Related

- [Getting Started](/docs/start/getting-started): the first evening, including the browser warning
- [Nerd Notes](/docs/nerd-notes): the stack, the API, and the short container recipe
- [SSH Access](/docs/settings/ssh): an admin's command-line sign-in, off until someone turns it on
- [Remote Access](/docs/settings/remote-access): opening the app away from home
- [Help & Support](/docs/help): everyday troubleshooting
- [Security Guide](/docs/help/security-guide): backups and what every owner should do

## Nerd Notes

Checked against quark v0.70.0: its source and its `Dockerfile`. The product's container guide and architecture notes
at this tag still describe SQLite, in-app updates, and an embedded remote-access node, so these notes follow the
source. The image is published as `ghcr.io/autobutler-org/quark:0.70.0` and `:latest`, for `linux/amd64` and
`linux/arm64`. Nothing was run for this check.

| Route                               | Good for                              | How you reach it                 |
| ----------------------------------- | ------------------------------------- | -------------------------------- |
| [A Linux machine](#a-linux-machine) | Notes only. The old installer is gone | Needs `QUARK_DATABASE_URL`       |
| [A container](#in-a-container)      | Docker, Podman, or Kubernetes         | `http://<host>:8080`, behind TLS |

Both run the same binary from the same release. Releases are built for Linux on `x86_64` and `arm64` only. There is no
macOS, Windows, or 32-bit server build (`.goreleaser.yaml` builds `linux` / `amd64` and `arm64`). The `.AppImage`
files on a release page are the Linux desktop app, not the server. v0.70.0 publishes
`quark_Linux_x86_64.tar.gz`, `quark_Linux_arm64.tar.gz`, and `quark_0.70.0_checksums.txt`, plus the AppImage files.

### A Linux machine

v0.70.0 publishes Linux archives, and `quark serve` still runs from them, but this release removed `quark install`,
the `apt` helpers, in-place self-update, and repair. This page does not give a bare-metal install recipe for a flow
the release no longer ships. A Quark device is updated by its host. **Settings → Updates** says
**OS and Quark updates are managed by NixOS.**

`quark serve` needs `QUARK_DATABASE_URL`. Without it, Quark refuses to start and names that variable. The oldest
PostgreSQL it starts on is 14.

### In a container

Every release publishes `ghcr.io/autobutler-org/quark:<version>` (the version without the leading `v`) and `:latest`,
for `linux/amd64` and `linux/arm64`. The image downloads that release's Linux archive, checks it, and copies the
binary in. It does not compile Quark. `:latest` moves when a release is published. Pin a version tag when you want to
choose when the image changes. [Nerd Notes](/docs/nerd-notes#with-docker) has the same `docker run` and Compose file
in short form.

Replace the example URL with a PostgreSQL database the container can reach.

```bash
docker run -d --name quark --restart unless-stopped -p 8080:8080 \
  -e QUARK_RESTART_SUPERVISED=1 \
  -e QUARK_DATABASE_URL=postgres://quark:quark@db.example:5432/quark \
  -v quark-data:/var/lib/quark ghcr.io/autobutler-org/quark:latest
```

The same thing in a `compose.yaml`:

```yaml
services:
  quark:
    image: ghcr.io/autobutler-org/quark:latest
    restart: unless-stopped
    environment:
      QUARK_RESTART_SUPERVISED: "1"
      QUARK_DATABASE_URL: postgres://quark:quark@db.example:5432/quark
    ports:
      - "8080:8080"
    volumes:
      - quark-data:/var/lib/quark

volumes:
  quark-data:
```

Then `docker compose up -d`. Open `http://localhost:8080` and you get the setup screen. Files live in the volume.
Accounts and the rest of the database live in PostgreSQL. The image sets `PORT=8080`, `QUARK_INSECURE=true`, and
`GIN_MODE=release`. The entrypoint is `quark` and the default command is `serve`, so other commands work too:
`docker run --rm -e QUARK_DATABASE_URL=... ghcr.io/autobutler-org/quark:latest version`.

The image does not set `QUARK_RESTART_SUPERVISED`, because it can't see the container's restart policy. Set it to
`1` (or `true`) beside `--restart`, and admins get **Restart Quark** in **Settings → Updates and maintenance**. Without
a restart policy, leave it unset, or that button stops Quark for good.

A basic install needs `QUARK_DATABASE_URL`. These are the ones you might add:

| Variable                   | When to set it                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `QUARK_TRUSTED_PROXIES`    | Behind a reverse proxy: its IP or range, so sign-in limits apply per real client    |
| `QUARK_DATABASE_URL`       | Required. The `postgres://` URL of the database Quark should use                    |
| `QUARK_INSECURE`           | `false`, with `HTTPS_PORT` (such as `8443`), to serve Quark's own self-signed HTTPS |
| `QUARK_TLS_CERT`           | With `QUARK_TLS_KEY` and `QUARK_INSECURE=false`: your own PEM certificate and key   |
| `QUARK_RESTART_SUPERVISED` | `1` beside a restart policy, so an admin can use **Restart Quark**                  |

Nothing on the host is changed by starting the container. The image's sudoers file still allows `mount` and `umount`
under `/var/lib/quark/data/mounts/`. The binary mounts drives through `udisks2`, and this image does not install
`udisks2`, `restic`, or `pg_dump`. Snapshot backups need `restic` and `pg_dump` on `PATH`.

#### Mount the whole `/var/lib/quark`

Mount `/var/lib/quark`, not just `data/` inside it. `data/` holds every file you upload, the certificate, and the
other files beside the database. The database itself is PostgreSQL. Mount only `data/` and the files beside it are
lost each time the container is recreated. The image declares `VOLUME /var/lib/quark` for this reason. The
`Dockerfile` comment still mentions a `tsnet/` folder. The server no longer keeps remote-access state there.

For a folder on the host instead of a named volume, use an absolute path. Docker treats a relative path as the name of
a new volume, and Quark comes up without its files.

#### Don't override the user

The container runs as the user named `quark`, uid 999, gid 999, shell `/usr/sbin/nologin`. Quark keeps its data under
`/var/lib/quark` only for that user name (`isRunningAsServiceUser` in `pkg/util/storageutil/dir.go`). Anything else
uses `$HOME/quark/data`, which has two outcomes:

- **A uid the image doesn't know** (`docker run -u 1000`, or `runAsUser: 1000` in Kubernetes): Quark doesn't start.
  `docker logs` shows `failed to create data directory: mkdir /quark: permission denied`, and with a restart policy
  the container restarts in a loop.
- **A user with a home folder, such as root:** Quark starts, but its data goes to a folder outside your mount, so it
  comes up empty on every restart.

If your platform needs a numeric user, `999` resolves to `quark` and works.

If a host folder gives a permission error, fix its ownership instead of changing the user:

```bash
sudo chown -R 999:999 /absolute/path/to/quark
```

#### HTTPS

The image serves plain HTTP on port 8080 (`QUARK_INSECURE=true`). Put your reverse proxy, ingress, or load balancer
in front for HTTPS. Do not expose port 8080 straight to the internet. To use Quark's own self-signed certificate
instead, set `QUARK_INSECURE=false` and `HTTPS_PORT` (for example `8443`). Only the value `true` turns TLS off, so
unsetting `QUARK_INSECURE` does the same thing (`cmd/quark/serve/serve.go`).

To serve a certificate of your own, such as one from an internal CA, also set `QUARK_TLS_CERT` and `QUARK_TLS_KEY` to
the PEM certificate and key, or pass `quark serve --tls-cert <path> --tls-key <path>`. Quark then writes no
self-signed pair. A pair replaced on disk is picked up without a restart, so replace both files together. One
without the other, a pair that won't load, or either one with `QUARK_INSECURE=true` stops `quark serve` at startup
with an error naming the flag. The same flags work on a Linux machine.

#### Behind a proxy

Sign-in, setup, and account recovery are rate-limited per client IP address. Unlocking a vault is not part of that
limit. The vault opens in the app with the account's sign-in password, and a wrong password never reaches the server.
There is no `POST /api/v0/vault/unlock`. The limited paths are login, salt, setup, recover, recover keys, the vault
key during recovery, account requests, the recovery phrase, password changes, and a storage device's role. So are
the routes that ask for the password again: unlocking the private photo collection
(`POST /api/v0/photos/private/unlock`), the restore routes under `/api/v0/storage/devices/snapshot-backup/`, `PUT`
of a vault key, and `DELETE` of a vault (`authRateLimitedPaths` and `authRateLimitedMethods` in
`internal/server/middleware/middleware.go`). The bucket is 5 requests a second, with a burst of 10. Past it the
answer is `429` "too many requests, please slow down".

Behind a proxy, every request comes from the proxy, so set `QUARK_TRUSTED_PROXIES` to the proxy's IP or range
(comma-separated, such as `10.244.0.0/16`). Then Quark reads the real client address from `X-Forwarded-For`. Without
it, all clients share one limit, and one person guessing passwords locks everyone else out of sign-in.

Setting it replaces the default, `127.0.0.1,::1`. An entry that is not an IP or a range stops `quark serve` at
startup with an error naming it. Do not set it wider than your proxy: anything inside the range can claim to be any
client. The source comment still calls that default the remote-access proxy. v0.70.0's server no longer runs that
in-process proxy.

#### USB drives

On Linux, Quark lists and mounts drives through `udisks2` over D-Bus. The published image does not install `udisks2`.
A drive Quark can see but cannot mount can still carry `needsRestart: true` in
`GET /api/v0/storage/devices/status`, and its card says "Quark can't reach this drive until it restarts."

#### Updates in a container

**Settings → Updates** shows the installed version. It does not download a new binary. Pull a newer image and
recreate the container. **Restart Quark** exits, so run with `--restart unless-stopped` or `always`. The button
shows only with `QUARK_RESTART_SUPERVISED=1`.

#### PostgreSQL

Set `QUARK_DATABASE_URL` to a `postgres://` URL. Quark creates its tables on first start. It refuses to start if the
URL is missing, the database does not answer, or the schema is one this build cannot carry forward. Keep the volume
mounted: your files, the certificate, and the other data-directory files still live there.

If the data directory still has `quark.db` and PostgreSQL is empty, start moves the rows, checks them, and archives
the SQLite file as `quark.db.pre-postgres.bak`. `quark move-to-postgres` does the same move by hand. The move is
one-way.

Content search and music search use PostgreSQL's full-text search. One replica is still the rule.

A snapshot backup stores the files and one `pg_dump` of the database in a restic repository on the backup drive.
`restic` and `pg_dump` must be on `PATH`.

To move a whole install to a new machine or a new volume, take a bundle. With Quark stopped,
`quark bundle export -o <file>` writes one tar file whose first entry is `postgres.dump`, plus the built-in drive's
files and trash, and profile pictures. `quark bundle import <file>` starts a new install from it. Import still
accepts an older bundle whose first entry is `quark.db`. The target must have no account yet: one that does is
refused before anything is written, and nothing is merged. Sessions are copied, so people stay signed in.
Certificates and the key behind anonymous poll answers stay behind, and a USB drive's files move with the drive.
Export needs `pg_dump` on `PATH`.

#### Kubernetes

Run one replica with `strategy: Recreate`, on a `ReadWriteOnce` volume mounted at `/var/lib/quark`. A second copy
writing the same files would corrupt them, and scaling out is not supported. Set `QUARK_DATABASE_URL`, set
`QUARK_TRUSTED_PROXIES` to the ingress range, and set `QUARK_RESTART_SUPERVISED=1` in the Deployment's `env`, since
the Deployment starts Quark again.

### Troubleshooting

#### Quark won't start: `failed to bind TLS listener on :443`

This line means Quark couldn't open port 443. Either another program has it, or the process lost its permission to
use the port. Free the port. In a container, read `docker logs quark`. The image serves plain HTTP on 8080 unless
you turn TLS on.

#### Quark won't start: this build of Quark will not start on this database

Quark updates its database when a new version first starts. If that step was cut off, by a power cut for example,
the database is marked dirty and the next start stops. A container with a restart policy restarts in a loop.

- **Update first.** Quark checks on start whether the interrupted step had already finished. If it had, Quark
  clears the mark and starts. Install the newest release, or pull the newest image, and start it again.
- **If it still refuses,** nothing has been changed. Make a copy of the database before you try the steps the
  message names.
- **The database is newer than this build.** An older Quark was started on a newer database. Install the release
  that last ran on this machine, or a later one.

On PostgreSQL, what Quark can't fix reads `the PostgreSQL database … is marked dirty at migration N`. Quark never
resets a PostgreSQL database on its own, so restore it from your database backup, or follow the message.

Without `QUARK_DATABASE_URL`, the start error names that variable.

#### The container comes up empty after a restart

The container is running as a different user, or the host path is relative. See
[Don't override the user](#dont-override-the-user) and [Mount the whole `/var/lib/quark`](#mount-the-whole-varlibquark).

#### The container keeps restarting: `mkdir /quark: permission denied`

The container runs as a uid the image doesn't know, such as `-u 1000` or a Kubernetes `runAsUser`. Remove the
override, or use `999`. See [Don't override the user](#dont-override-the-user).

#### Behind my proxy, everyone is locked out of sign-in

`QUARK_TRUSTED_PROXIES` isn't set to your proxy's range, so every client shares one rate limit. See
[Behind a proxy](#behind-a-proxy).

#### A restart leaves the container stopped

Quark exits for **Restart Quark**, and nothing started it again. Run the container with `--restart unless-stopped`.
The button shows only with `QUARK_RESTART_SUPERVISED=1`.
