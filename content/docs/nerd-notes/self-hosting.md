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

This page covers the container, which is the way to run Quark on a machine you already have. There is no installer for
Debian, Ubuntu or Armbian anymore. A Quark device runs its own system image, and an admin can turn on
[automatic updates](/docs/settings/versions#turn-on-automatic-updates) for it.

Quark needs a PostgreSQL database. Set `QUARK_DATABASE_URL` before it starts. Releases of the server are for Linux
only. The AppImage files on a release page are the Linux desktop app.

The commands, addresses, and settings are in Nerd Notes. A shorter container recipe is also on
[Nerd Notes](/docs/nerd-notes#with-docker). This page is the longer one.

## How to use it

1. Start PostgreSQL, create an empty database, and run the container in Nerd Notes with `QUARK_DATABASE_URL` set.
2. Open `http://<host>:8080`. Put HTTPS in front of that port. Do not expose 8080 to the internet. Then you get the
   same first-run setup a Quark device shows: the terms, your owner account, and a theme.
3. Later, **Settings → Updates and maintenance** shows the installed version. To move a container to a newer release,
   pull the newer image and recreate the container.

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

The routes, updates, image contents, probes, multi-instance mode and `quark doctor` were checked against the quark
v0.72.0 source. The proxy, bundle and first-start database notes were last checked at v0.70.0. The image is published as
`ghcr.io/autobutler-org/quark:0.72.0` and `:latest`, for `linux/amd64` and `linux/arm64`. Nothing was run for these
checks.

| Route                               | Good for                              | How you reach it                 |
| ----------------------------------- | ------------------------------------- | -------------------------------- |
| [A Quark device](#a-quark-device)   | ODROID-N2, N2+ and Raspberry Pi 4     | `https://quark.local`            |
| [A Linux machine](#a-linux-machine) | NixOS module, Nix, or release archive | Needs `QUARK_DATABASE_URL`       |
| [A container](#in-a-container)      | Docker, Podman, or Kubernetes         | `http://<host>:8080`, behind TLS |

All three run the same binary from the same release. Releases are built for Linux on `x86_64` and `arm64` only. There
is no macOS, Windows, or 32-bit server build (`.goreleaser.yaml` builds `linux` / `amd64` and `arm64`). The `.AppImage`
files on a release page are the Linux desktop app, not the server. v0.72.0 publishes `quark_Linux_x86_64.tar.gz`,
`quark_Linux_arm64.tar.gz`, and `quark_0.72.0_checksums.txt`, plus the AppImage files.

### A Quark device

A Quark device runs a NixOS image that holds the system, PostgreSQL and Quark together. Each release builds it for two
boards: the ODROID-N2 (and N2+) (`odroidn2`) and the Raspberry Pi 4 (`rpi4b`). The Armbian images are gone, and so are
the ODROID-M1S and ODROID-C4 images, which v0.71.1 was the last release to build. Each board also has a desktop image,
which shows Quark on an attached screen.

Updates replace the whole system at once, are signed, and roll back if the new one does not start. An admin turns them
on in Settings. They come from `quark.releases.autobutler.org`, which is on an outside CDN. The desktop images do not
get these updates yet. [Versions](/docs/settings/versions#nerd-notes) has the details.

#### Flashing a board image

NixOS board images are not attached to GitHub Releases. Download the image and its checksum from the release CDN:

```bash
TAG=v0.80.0
BOARD=odroidn2   # or rpi4b

mkdir -p "quark-nixos-${TAG}" && cd "quark-nixos-${TAG}"
curl -fSL -O "https://quark.releases.autobutler.org/quark/${TAG}/${BOARD}/quark-nixos-${BOARD}.img.xz.sha256"
curl -fSL -O "https://quark.releases.autobutler.org/quark/${TAG}/${BOARD}/quark-nixos-${BOARD}.img.xz"
sha256sum -c "quark-nixos-${BOARD}.img.xz.sha256"
```

Confirm `sha256sum` prints `OK`, then write the decompressed image to the **whole block device** (for example `/dev/sda`
or `/dev/mmcblk0`, never a partition like `/dev/sda1`):

```bash
lsblk -o NAME,SIZE,FSTYPE,LABEL,MODEL,TRAN,MOUNTPOINT
udisksctl unmount -b /dev/sdX1 2>/dev/null || true
udisksctl unmount -b /dev/sdX2 2>/dev/null || true

xz -dc "quark-nixos-${BOARD}.img.xz" \
  | sudo dd of=/dev/sdX bs=4M conv=fsync status=progress
sync
udisksctl unmount -b /dev/sdX1 2>/dev/null || true
udisksctl unmount -b /dev/sdX2 2>/dev/null || true
```

#### Booting and connecting (ODROID-N2 / N2+ and Raspberry Pi 4)

- **ODROID-N2 / N2+ boot switch:** Seat the eMMC module firmly until it clicks (or insert a microSD card with no eMMC
  attached) and set the slide switch next to the eMMC module to **`MMC`** (pushed right, toward the eMMC — not `SPI`).
  Leaving the switch on **`SPI`** boots Petitboot instead; Petitboot grabs a DHCP lease and answers pings, while
  refusing TCP ports `22`, `80`, and `443` and ignoring `/boot/extlinux/extlinux.conf`.
- **First-boot time and diagnostics:** Wait 1–2 minutes while NixOS expands the root partition, initializes PostgreSQL,
  and generates its self-signed certificate. On the ODROID-N2/N2+, a blinking blue heartbeat LED means Linux has booted,
  and an attached HDMI monitor shows live kernel and systemd logs (`console=tty0`). A solid red LED with no blue LED
  while the board answers `ping` and times out (`filtered`) on all TCP ports means U-Boot failed to read storage and
  fell back to PXE/DHCP — use `v0.80.0` or later for Hardkernel red-PCB Kingston eMMC modules.
- **HTTPS-only on port 443:** Unlike the container (`:8080`), the appliance image serves **HTTPS on port `443` only**
  (port `80` is closed by the firewall). Open `https://quark.local` (or `https://<LAN-IP>` from your router's DHCP
  leases), accept the self-signed certificate warning, and create your owner account.
- **SSH is off by default:** There is no default SSH password and no root login. After finishing first-run setup, turn
  SSH on and add your public key under **Settings → Network → SSH access**, then sign in as `quark@quark.local`. See
  [SSH Access](/docs/settings/ssh).

### A Linux machine

There is no installer. A release gives you the `quark` program, as a Nix flake or a Linux archive. Setting up the
database, a service that starts Quark at boot, and backups of the machine is up to you. There is no `quark install`, no
`apt` updates, no in-place self-update, and no repair. The **Automatic updates** screen says **Managed outside Quark** on
such a machine.

**With Nix** (since v0.73.0). Each release carries a flake, `quark-nix.tar.gz`, that installs the released server on
`x86_64` and `arm64` Linux:

```bash
nix profile add 'https://github.com/autobutler-org/quark/releases/latest/download/quark-nix.tar.gz#quark'
nix profile upgrade --refresh quark   # move to the newest release
```

- To stay on one version, replace `latest/download` with `download/v0.73.0`. Always do that for a flake input:
  `flake.lock` records a hash, and it stops matching when `latest` moves.
- `github:autobutler-org/quark` does not work as a flake address, because the repository does not hold the built web
  app.
- Backups need `restic`, `pg_dump` and `pg_restore` on the `PATH`. Some raw photos need `exiftool`.
- Port 443 needs root or `CAP_NET_BIND_SERVICE`. Pick a higher port to run as yourself:

```bash
QUARK_DATABASE_URL='postgres:///quark?host=/run/postgresql' HTTPS_PORT=8443 quark serve
```

These commands come from the v0.73.0 README. They were not run for this page.

**As a NixOS service** (since v0.74.0). If you already run a NixOS host and want Quark alongside your other services
rather than flashing the dedicated Quark appliance image, each release's `quark-nix.tar.gz` (and the `nix-release`
branch) exports `nixosModules.default` providing `services.quark`. Enabling it creates the `quark` system user,
`quark.service`, and a database in the host's PostgreSQL.

Main options in `services.quark`:

- `listenAddress` (default `127.0.0.1`) and `port` — where Quark binds (since v0.75.0).
- `castPort` (default `41910`) — port used for local casting; `openFirewall` opens `castPort` as well (since v0.75.0).
- `tls.enable`, `tls.certificate`, `tls.key`, and `trustedProxies` — TLS termination or reverse-proxy trust.
- `database.*`, `dataDir`, and `environmentFile` — PostgreSQL connection, storage path, and extra environment variables.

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

Nothing on the host is changed by starting the container. The image includes `restic` and the PostgreSQL 19 client tools
(`pg_dump`, `pg_restore`, `psql`), which snapshot backups and `quark bundle` need. It does not include `udisks2`, which
Quark uses to mount drives, or `sudo`.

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
There is no `POST /api/v1/vault/unlock`. The limited paths are login, salt, setup, recover, recover keys, the vault
key during recovery, account requests, the recovery phrase, password changes, and a storage device's role. So are
the routes that ask for the password again: unlocking the private photo collection
(`POST /api/v1/photos/private/unlock`), the restore routes under `/api/v1/storage/devices/snapshot-backup/`, `PUT`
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

A drive you plug into the host does not show up in **Settings → Storage and backups**. Quark finds and mounts drives
through `udisks2` on the system D-Bus, and the image has neither. `--privileged` and a restart don't change that.
**Features** in **Settings → Health** lists **USB storage auto-mount** among what needs attention.

To use a host drive, mount it on the host and bind-mount a folder from it under `/var/lib/quark`. Quark sees a folder
there, not a drive, so it can't have a role such as **Backup drive**. For backups, copy the volume and run `pg_dump` on
the database yourself.

Checked against the quark v0.73.0 source. Earlier releases could list such a drive with "Quark can't reach this drive
until it restarts." The `needsRestart` field behind that message is still in the API, but nothing sets it anymore.

#### Updates in a container

**Settings → Updates and maintenance** shows the installed version. A container never downloads a new version itself,
and its **Automatic updates** screen says **Managed outside Quark**. Pull a newer image and recreate the container.
**Restart Quark** exits, so run with `--restart unless-stopped` or `always`. The button shows only with
`QUARK_RESTART_SUPERVISED=1`.

#### PostgreSQL

Set `QUARK_DATABASE_URL` to a `postgres://` URL. Quark creates its tables on first start. It refuses to start if the
URL is missing, the database does not answer, or the schema is one this build cannot carry forward. Keep the volume
mounted: your files, the certificate, and the other data-directory files still live there.

If the data directory still has `quark.db` and PostgreSQL is empty, start moves the rows, checks them, and archives
the SQLite file as `quark.db.pre-postgres.bak`. `quark move-to-postgres` does the same move by hand. The move is
one-way.

Content search and music search use PostgreSQL's full-text search.

A snapshot backup stores the files and one `pg_dump` of the database in a restic repository on the backup drive.
The image has both `restic` and `pg_dump`. The repository opens with `data/restic.key` in the volume, or with the
16-word Backup Key. Lose the volume without either and the backup can't be read. See
[The keys to a backup drive](/docs/system/storage-and-backups#the-keys-to-a-backup-drive).

To move a whole install to a new machine or a new volume, take a bundle. With Quark stopped,
`quark bundle export -o <file>` writes one tar file whose first entry is `postgres.dump`, plus the built-in drive's
files and trash, and profile pictures. `quark bundle import <file>` starts a new install from it. Import still
accepts an older bundle whose first entry is `quark.db`. The target must have no account yet: one that does is
refused before anything is written, and nothing is merged. Sessions are copied, so people stay signed in.
Certificates, the backup keys and the key behind anonymous poll answers stay behind, and a USB drive's files move with
the drive.
Export needs `pg_dump` on `PATH`.

#### Kubernetes

Run one replica with `strategy: Recreate`, on a `ReadWriteOnce` volume mounted at `/var/lib/quark`. To run more than
one, use [multi-instance mode](#more-than-one-instance). Set `QUARK_DATABASE_URL`, set `QUARK_TRUSTED_PROXIES` to the
ingress range, and set `QUARK_RESTART_SUPERVISED=1` in the Deployment's `env`, since the Deployment starts Quark again.

Two probes need no sign-in. `GET /api/v1/health/live` answers 200 as soon as Quark accepts connections.
`GET /api/v1/health/ready` answers 200 once migrations are done and the database answers, and 503 before that and while
Quark is shutting down.

```yaml
livenessProbe:
  httpGet:
    path: /api/v1/health/live
    port: 8080
readinessProbe:
  httpGet:
    path: /api/v1/health/ready
    port: 8080
```

#### More than one instance

Several instances can share one PostgreSQL database and one files store behind a load balancer. Set
`QUARK_MULTI_INSTANCE=true` on each, or pass `--multi-instance` to `quark serve`. Run one instance per container.

- Quark serves plain HTTP and never writes its own certificate. End HTTPS at the load balancer, and set
  `QUARK_TRUSTED_PROXIES` to its range. Setting `QUARK_TLS_CERT` or `QUARK_TLS_KEY` as well stops Quark at startup.
- A leftover `quark.db` is not moved into PostgreSQL. Do that with a single instance first.
- Features tied to one machine are off: remote access, USB drives and their roles, camera import, SSH, the device name,
  **Restart Quark**, and casting to a TV. Their routes that change something answer 409.
- Updates come from a newer image. Only one instance runs the migrations at a time. An older instance can start on a
  database that a newer release has already migrated, so instances can be replaced one by one.

### Check a machine with `quark doctor`

`quark doctor` lists the optional software Quark looks for, such as `restic`, the PostgreSQL client tools and `udisks2`.
It says which features work without each one, and how to fix what is missing. It always exits 0, so don't use it as a
health check.

```bash
docker exec quark quark doctor
```

Any signed-in account gets the same report from `GET /api/v1/doctor`. It is cached, and `?refresh=true` checks again.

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
