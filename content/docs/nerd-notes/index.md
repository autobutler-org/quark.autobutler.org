---
title: Nerd Notes
description: Where the technical notes for each part of Quark live, and how the box itself is put together
navigation:
  title: Nerd Notes
  order: 1
---

# Nerd Notes

Each feature's page ends with a Nerd Notes section. That section holds the detail the rest of the page leaves out.
This page lists those sections. It also covers how Quark is built, when that does not belong on one feature.

These notes match Quark 0.70.0.

## How to use it

1. Find the feature in the list below.
2. Open its page. The last section, **Nerd Notes**, is the technical part.
3. For how Quark is built, how sign-in works, and a short container recipe, stay on this page and read **Nerd Notes**
   at the bottom.

## The notes, by page

### Start here

- [Getting Started](/docs/start/getting-started#nerd-notes): the first evening, sign-in, and updates
- [Connecting](/docs/start/connecting#nerd-notes): finding your Quark on your home WiFi
- [How It Works](/docs/start/how-it-works#nerd-notes): why your files stay on hardware you control

### Household

- [Files](/docs/files#nerd-notes): uploading, finding, and downloading files
- [File Types](/docs/files/file-types#nerd-notes): which files open inside Quark
- [Google Takeout Guide](/docs/files/google-takeout#nerd-notes): bringing a Google export onto Quark
- [Photos](/docs/photos#nerd-notes): the picture library, and playing an album on a spare screen
- [Phone Backup](/docs/photos/phone-backup#nerd-notes): copying a phone's photos to your Quark
- [Archive and Private](/docs/photos/archive-and-private#nerd-notes): taking photos out of your everyday library
- [Music](/docs/music#nerd-notes): the songs already on your drives, in one library
- [Videos](/docs/videos#nerd-notes): the films and shows in your Movies and TV folders
- [Calendar](/docs/calendar): one shared calendar for the household
- [Docs](/docs/docs#nerd-notes): writing documents on your Quark
- [Sheets](/docs/sheets#nerd-notes): spreadsheets
- [Sheets formulas](/docs/sheets/formulas#nerd-notes): the functions a spreadsheet can use
- [Slides](/docs/slides#nerd-notes): slide decks
- [Books](/docs/books#nerd-notes): the library index, the readers, and their endpoints
- [Feeds](/docs/feeds#nerd-notes): articles from the sites you follow
- [Chat](/docs/chat#nerd-notes): messages between the people on your Quark
- [Vault](/docs/vault#nerd-notes): your own passwords, opened with the password you already sign in with

### Manage

- [System](/docs/system#nerd-notes): health readings and background jobs
- [Storage and Backups](/docs/system/storage-and-backups#nerd-notes): drives, and making a second copy
- [Users and sharing](/docs/users#nerd-notes): who can do what, and how you share
- [Settings Reference](/docs/settings#nerd-notes): every Settings tab
- [Remote Access](/docs/settings/remote-access#nerd-notes): the iPhone and Android apps, away from home
- [SSH Access](/docs/settings/ssh#nerd-notes): an admin's command-line sign-in on the home network
- [Versions](/docs/settings/versions#nerd-notes): which version you run, and how an update starts

### Help

- [Help](/docs/help#nerd-notes): what to try when something on screen does not make sense
- [Security Guide](/docs/help/security-guide#nerd-notes): passwords, backups, and remote access
- [Keyboard Shortcuts](/docs/help/keyboard-shortcuts#nerd-notes): shortcuts, grouped by where you are
- [Accessibility](/docs/help/accessibility#nerd-notes): large text, a screen reader, and reduced motion

[Self-Hosting](/docs/nerd-notes/self-hosting#nerd-notes) is the long guide for a container you run. A Quark device
needs no install. [Getting Started](/docs/start/getting-started) covers that first evening.

## If something goes wrong

A page that will not open, or a file that seems missing, is on [Help](/docs/help). A container that will not start
is on [Self-Hosting](/docs/nerd-notes/self-hosting).

## Related

- [Self-Hosting](/docs/nerd-notes/self-hosting): running Quark on a computer you already have
- [Getting Started](/docs/start/getting-started): the first evening with a Quark device
- [Remote Access](/docs/settings/remote-access): using the phone apps away from home
- [Vault](/docs/vault): passwords, opened with the password you already sign in with
- [Calendar](/docs/calendar): the shared household calendar
- [Books](/docs/books): e-books, PDFs, comics, and audiobooks, to read or play
- [Security Guide](/docs/help/security-guide): what every owner should do
- [Versions](/docs/settings/versions): which Quark version these docs describe

## Nerd Notes

Checked against quark v0.76.0: the container image's settings, the route list, the database notes, and the backup
layout, each against the source at that tag. The API reference is `/openapi.json`. The recipes were last run end to
end on v0.59.0. [Live events](#live-events) was checked against v0.76.0.

### Stack

| Layer      | Technology                                                        |
| ---------- | ----------------------------------------------------------------- |
| Backend    | Go + [Gin](https://github.com/gin-gonic/gin)                      |
| Frontend   | [Flutter](https://flutter.dev) (web, iOS, Android, Linux desktop) |
| Database   | PostgreSQL, required by `QUARK_DATABASE_URL`                      |
| Migrations | SQL files built into the binary, run by Quark itself              |
| DB queries | [sqlc](https://sqlc.dev)                                          |
| API docs   | Huma runtime OpenAPI 3.1, at `/openapi.json`                      |

The backend is a single Go binary that serves the REST and WebSocket API and the Flutter web build. Every start runs
any database migrations the new version brings.

There is no AI in Quark. The binary and the apps carry no models, and nothing calls an AI service.

### On a Quark device

A Quark device runs `quark serve` on a NixOS image, and gets signed updates of the whole system when an admin asks for
them ([Versions](/docs/settings/versions#nerd-notes)). It serves HTTPS on `:443` with
a self-signed certificate it generates on first boot. To serve your own certificate instead, give `quark serve`
`--tls-cert` and `--tls-key` (or `QUARK_TLS_CERT` and `QUARK_TLS_KEY`). Open `https://quark.local` (or your
hostname) and expect a certificate warning. [Getting Started](/docs/start/getting-started) explains why.

On first boot, the web UI shows a setup screen. Create your owner account there. A container shows that same screen.

### With Docker

Every release publishes an image to the GitHub Container Registry, for `linux/amd64` and `linux/arm64`:

| Tag                                   | What it is                                           |
| ------------------------------------- | ---------------------------------------------------- |
| `ghcr.io/autobutler-org/quark:0.70.0` | One release. The tag is the version without the `v`  |
| `ghcr.io/autobutler-org/quark:latest` | The newest release. It moves when a release goes out |

The image doesn't build Quark. It downloads that release's Linux archive, checks it against the release's checksums,
and copies the binary in. So the container runs the same binary as a Quark device.
[Self-Hosting](/docs/nerd-notes/self-hosting#nerd-notes) is the long guide. This is the short recipe.

With `docker run`:

```bash
docker run -d --name quark --restart unless-stopped -p 8080:8080 \
  -e QUARK_RESTART_SUPERVISED=1 \
  -e QUARK_DATABASE_URL=postgres://quark:quark@db.example:5432/quark \
  -v quark-data:/var/lib/quark ghcr.io/autobutler-org/quark:latest
```

Or with Docker Compose, in a `compose.yaml`:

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

Then `docker compose up -d`. Either way, open `http://localhost:8080` and you get the setup screen. Pin a version tag
instead of `latest` if you want to choose when the image changes. The example URL assumes a PostgreSQL database you
already run and can reach from the container. Quark will not start without `QUARK_DATABASE_URL`.

What the image expects:

- **One volume, at `/var/lib/quark`.** Mount the whole folder, not just `data/` inside it. `data/` holds every file
  you upload. The database is PostgreSQL, named by `QUARK_DATABASE_URL`. For a folder on the host, use an absolute
  path owned by uid 999: `sudo chown -R 999:999 /path/to/quark`.
  [Self-Hosting](/docs/nerd-notes/self-hosting#mount-the-whole-varlibquark) names each directory.
- **One port, `8080`.** It's plain HTTP. Put a reverse proxy in front for HTTPS, and don't expose 8080 to the
  internet.
- **The user it ships with.** The container runs as `quark` (uid 999). Don't pass `-u` or `user:`: Quark keeps its
  data in `/var/lib/quark` only when the user is named `quark`. A uid the image doesn't know, such as `-u 1000`,
  stops Quark from starting at all (`mkdir /quark: permission denied` in `docker logs`), and the container restarts
  in a loop. A user with a home folder, such as root, starts with its data outside the volume, so Quark comes up
  empty. A numeric `999` is fine where a platform needs one.
- **A restart policy.** When an admin uses **Restart Quark**, Quark exits, so it needs `unless-stopped` or `always`
  to come back. `QUARK_RESTART_SUPERVISED=1` tells Quark that something will start it again, which shows
  **Restart Quark** in **Settings → Updates and maintenance**. The image can't see its own restart policy, so it doesn't
  set this. Without a restart policy, leave it unset, or that button stops Quark for good.

The image already sets `PORT=8080`, `QUARK_INSECURE=true` and `GIN_MODE=release`. A basic install also needs
`QUARK_DATABASE_URL`. These are the ones you might add:

| Variable                   | When to set it                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `QUARK_TRUSTED_PROXIES`    | Behind a reverse proxy: its IP or range, so sign-in limits apply per real client    |
| `QUARK_DATABASE_URL`       | Required. The `postgres://` URL of the database Quark should use                    |
| `QUARK_INSECURE`           | `false`, with `HTTPS_PORT` (such as `8443`), to serve Quark's own self-signed HTTPS |
| `QUARK_TLS_CERT`           | With `QUARK_TLS_KEY` and `QUARK_INSECURE=false`: your own PEM certificate and key   |
| `QUARK_RESTART_SUPERVISED` | `1` beside a restart policy, so an admin can use **Restart Quark**                  |

The entrypoint is `quark` and the default command is `serve`, so other commands work too:

```bash
docker run --rm ghcr.io/autobutler-org/quark:latest version
```

On Linux, Quark lists and mounts drives through `udisks2`. The published image does not install `udisks2`.
[Self-Hosting](/docs/nerd-notes/self-hosting#in-a-container) covers that, proxies, PostgreSQL and Kubernetes.
To run your own build instead, see [Development](#development).

### Authentication

All endpoints require a session token except `/auth/setup`, `/auth/salt`, `/auth/login`, `/auth/status`, and a few
other sign-in routes. HTTP Basic works too, with the auth key below as the password.

The password never leaves the client. The app asks for the account's salt, derives a 32-byte auth key from the
password, and sends that instead:

```bash
# Get the account's salt
curl -s 'http://localhost:8080/api/v1/auth/salt?username=you'
# → {"salt":"<base64, 16 bytes>","legacy":false,"legacyRecovery":false}

# Login with the derived auth key
curl -s -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"you","authKey":"<base64 auth key>"}'
# → {"token":"<64-char hex token>","legacyRecovery":false}

# Use the token
curl http://localhost:8080/api/v1/health \
  -H "Authorization: Bearer <token>"
```

The key is `HKDF-SHA256(Argon2id(password, salt, t=3, m=64 MiB, p=1), info="auth")`, sent as standard base64. The
`quark` binary derives it for you and prints only the key. It asks for the password without echoing it:

```bash
KEY="$(quark auth-key --host http://localhost:8080 -u you)"
curl -u "you:$KEY" http://localhost:8080/api/v1/auth/sessions
```

In the container, run it there: `docker exec -it quark quark auth-key --host http://localhost:8080 -u you`. A login
with a raw `password` and no `authKey` gets a `426`: only an app from before auth keys sends one. The examples use
`http://localhost:8080`, the local dev server. On a device the base URL is `https://quark.local`, and `curl` needs
`-k` because the certificate is self-signed. The product's
[docs/auth.md](https://github.com/autobutler-org/quark/blob/v0.70.0/docs/auth.md) has the full flow.

The server stores the SHA-256 of the auth key, not the password. Session tokens are 32 bytes from `crypto/rand` (64
hex characters). A session lasts 30 days without use, and at most 90 days from sign-in (`sessionDuration` and
`SessionMaxLifetime` in `pkg/util/authutil/service.go`). Pass the token as `Authorization: Bearer <token>` or as a
`session` cookie.

### Key endpoints

| Method | Path                                             | What it does                                             |
| ------ | ------------------------------------------------ | -------------------------------------------------------- |
| GET    | `/api/v1/health`                                 | System health (CPU, memory, disk, temperature, database) |
| GET    | `/api/v1/files`                                  | List files                                               |
| POST   | `/api/v1/files/upload/{rootDir}`                 | Upload files to a directory                              |
| GET    | `/api/v1/storage/devices/status`                 | List storage devices                                     |
| PATCH  | `/api/v1/storage/devices/rename?serial={serial}` | Rename a device                                          |
| GET    | `/api/v1/version`                                | Installed version                                        |

Every API route sits under `/api/v1/` (moved from `/api/v0/` in v0.75.0). The `v1` is part of the path, so keep it in
new scripts. `/api/v0/` still serves, in-process and with no redirect, the 578 legacy routes that existed before the
move; routes added after the move exist only under `/api/v1/` and return `404` under `/api/v0/`. Three routes outside
it need no sign-in: `/s/<token>` for a share link, `/sites/<slug>/` for a folder published as a website, and `/u/<token>`
for a guest upload link.
`/api/v1/shares` and `/api/v1/sites` manage them. See [Users](/docs/users#nerd-notes). The full parameter list
for every route is in the OpenAPI document at `/openapi.json` on your Quark. `/swagger` redirects to `/docs`. The
same reference is in the app, under **Settings → About → API Explorer**: browse every route, and try one signed in as
yourself, with your own permissions. Anything other than a `GET` asks before it is sent, because it really changes
things. This page covers what the OpenAPI document can't show, plus the routes that have no feature page of their own.

**Document previews** (v0.56.0, slides in v0.58.0) are read-only, and none of them is admin-only. Each one
needs read access on the file and writes nothing:

- `GET /api/v1/previews/document` streams a `.docx`, `.docm`, `.odt`, or `.rtf` as blocks, one JSON line each. It
  is what the read-only document viewer shows. Swagger's text names only the first three; the reader in
  `pkg/util/docreadutil` takes `.rtf` too. Nothing in the document is run or fetched.
- `GET /api/v1/previews/part` returns one image that stream names.
- `GET /api/v1/previews/properties` returns the title, author, and counts a file saved for itself. It reads the
  metadata entry, not the body. The extensions are the ones `formatForName` in `pkg/util/docpropsutil/helpers.go`
  accepts: `.docx`, `.docm`, `.dotx`, `.dotm`, `.pptx`, `.pptm`, `.ppsx`, `.potx`, `.xlsx`, `.xlsm`, `.xltx`,
  `.xltm`, `.odt`, `.ott`, `.odp`, `.otp`, `.ods`, `.ots`, and `.rtf`.
- `GET /api/v1/previews/slides` turns a `.pptx`, `.pptm`, or `.ppsx` into `.qslide` JSON for the read-only
  presentation viewer. It is what opening the deck as Quark slides would write, but nothing is saved beside the
  file. Pictures are named `part:ppt/media/…`, and `/previews/part` serves them. Macros are never opened. The
  `X-Quark-Import-Warnings` header counts what the import left out or approximated. A server busy converting other
  documents answers `503`.

Calendar, Books, and Music are not in this table. [Calendar](/docs/calendar), [Books](/docs/books#nerd-notes), and
[Music](/docs/music) have their own pages. The photo routes, such as `/api/v1/photos`, `/api/v1/albums`, and
`/api/v1/thumbnails`, are on [Photos](/docs/photos#nerd-notes).

### Moving files with the API

The recipes below assume two variables. On a device, `curl` needs `-k` for the self-signed certificate:

```bash
BASE=https://quark.local/api/v1
AUTH="Authorization: Bearer <token>"
```

Paths are relative to the top of your files. Without a `serial`, a request works on internal storage. Add
`serial=<serial>` to work on a USB drive (`GET /api/v1/storage/devices/status` lists the serials). Listing with
`GET /api/v1/files?rootDir=<folder>` and no `serial` merges every drive. You only see what you can read: anything
else answers `404`. Uploads, moves and deletes need write access to the folder.

**Upload a file:**

```bash
curl -k -X POST "$BASE/files/upload/Documents?keepBoth=true" -H "$AUTH" -F files=@report.pdf
# → {"paths":["<where each file landed>"]}
```

A name that's already taken is a `409`, unless you pass `overwrite=true` to replace it or `keepBoth=true` to save
beside it. With `keepBoth=true`, a file with different bytes lands as `report_(1).pdf`. If the existing file at that
name already holds the exact same bytes (since v0.75.0), nothing is written and Quark returns the existing path plus an
`"existing"` list, for example `{"paths":["KB/kb.txt"],"existing":["KB/kb.txt"]}`. The form field is `files`, plural.
A part under any other name is skipped. If the body has no `files` part, Quark answers `400`:

```json
{ "error": "no files in upload; send each file as a multipart part named files", "landed": [] }
```

A batch that stops partway answers with `landed`: the paths saved before it stopped. A `409` for a taken name includes
the path in the error string, for example `{"error":"vfs: conflict: /Documents/report.pdf","landed":[]}`. Resend only
the files `landed` doesn't list. A request refused up front, such as one for a folder you can't write to, has no
`landed`, and nothing was saved.

A body that also contains a `files` part answers `200`, and only the `files` parts are saved. A `files` part with
empty contents still counts: a new empty file is a file. Add more `-F files=@…` parts to send several files at once.

**Download a folder as a zip:**

```bash
curl -k -OJ --retry 5 "$BASE/files/download?filePath=Photos/2024" -H "$AUTH"
```

A folder is zipped as it streams, so an interrupted zip starts over. When every zip slot is busy for 10 seconds, Quark
answers `503` with a `Retry-After` header, which `--retry` honors. A single file downloads as itself and supports
`Range` requests, so `curl -C -` resumes it. Add `format=jpeg` to get a TIFF, BMP, or raw photo as a JPEG. A HEIC is
served as stored (quark #3915). For a JPEG of one, fetch `/api/v1/thumbnails/<path>?size=lg` (400 pixels) or
`?size=preview` (the whole photo, up to 2048 pixels on its long edge). Both exist only where Quark or an app could
make one, and answer `404` otherwise.

**Location in photos that leave.** Since v0.68.0 a zip does not carry the GPS tags of the JPEG, PNG, and WebP photos
in it. The stored files are never changed. The rule, from `pkg/util/usersettingsutil/download_strip.go`:

- A folder zip, a selection zip, and a download made with a `downloadToken` follow the account's settings:
  `removeDownloadLocation` (on unless turned off) and `removeDownloadCamera` (off unless turned on), both on
  `GET` and `PUT /api/v1/settings/me`. That `PUT` replaces the settings whole, so send every field you want kept.
- A single file fetched with a bearer token, a cookie, or HTTP Basic comes back as stored.
- `stripLocation=true|false` and `stripCamera=true|false` on the request override both. Any other value is a
  `400`. `stripCamera` also blanks the make, model, lens, serial numbers, and maker note.
- A single download that was asked to lose metadata answers with `X-Quark-Metadata-Removed`: `true` when it did,
  `false` when the type can't be stripped yet (HEIC, TIFF, camera RAW, video) and went out unchanged.
- A zip ends with `location-not-removed.txt` when it holds files of those types. A photo whose location could not
  be removed is left out of the zip, and the same file names it.

**Download a selection as one zip.** `POST $BASE/files/download-selection` takes a form field `paths`: a JSON array
of 1 to 2000 `{"serial": "", "filePath": "…"}` entries, from any folders and drives. It streams `selection.zip`.
A path you can't read, a missing one, a folder, or one on a drive that isn't attached is left out and named in
`skipped.txt` at the end of the zip. It never fails the download. Two files with the same name get `(1)`, `(2)`.

```bash
curl -k -o selection.zip -X POST "$BASE/files/download-selection" -H "$AUTH" \
  --form-string 'paths=[{"serial":"","filePath":"Photos/2024/a.jpg"},{"serial":"","filePath":"Documents/b.pdf"}]'
```

For a browser form, `POST $BASE/files/download-selection-token` with a JSON body `{"paths": […]}` returns
`{"token", "expiresAt", "selection"}`. Pass them as `downloadToken=` and `filePath=<selection>` on the form's URL.
The token fits that selection only.

**Resumable upload.** This is how the app sends files of 8 MiB and up. Open a session, then send chunks with a
`Content-Range` header. The chunk that reaches the end commits the file:

```bash
FILE=big.iso
SIZE=$(stat -c %s "$FILE")
CHUNK=$((8 * 1024 * 1024))

ID=$(curl -sk -X POST "$BASE/files/upload-session" -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"rootDir\":\"Backups\",\"fileName\":\"$FILE\",\"totalSize\":$SIZE}" | jq -r .sessionId)

# After a dropped connection, ask where to carry on, then run the loop again
OFFSET=$(curl -sk "$BASE/files/upload-session/$ID" -H "$AUTH" | jq -r .offset)

while [ "$OFFSET" -lt "$SIZE" ]; do
  END=$(( OFFSET + CHUNK < SIZE ? OFFSET + CHUNK - 1 : SIZE - 1 ))
  OFFSET=$(tail -c +$((OFFSET + 1)) "$FILE" | head -c $((END - OFFSET + 1)) |
    curl -sk -X PUT "$BASE/files/upload-session/$ID" -H "$AUTH" \
      -H 'Content-Type: application/octet-stream' \
      -H "Content-Range: bytes $OFFSET-$END/$SIZE" --data-binary @- | jq -r .offset)
done
```

- A session belongs to the account that opened it and expires 24 hours after it opens.
  `DELETE $BASE/files/upload-session/$ID` abandons it.
- A `409` with an `X-Upload-Offset` header means the chunk was out of step: that header is the offset to resume from.
  A `409` without it means the name is taken. Set `"overwrite": true` or `"keepBoth": true` when you open the session.
- One account can hold 32 sessions open, and a Quark 256 in all. Past that, opening one answers `429`.
- Add `"sha256": "<64 lowercase hex characters>"` when you open the session, and Quark hashes the staged file on the
  last chunk. A match commits the file and echoes `sha256` in the answer. A mismatch is a `422`, ends the session,
  and writes nothing. A value that isn't 64 lowercase hex characters is a `400` when the session opens.
- `GET $BASE/files/upload-sessions` lists the caller's open sessions.
- Quark clears staged chunks when it restarts. A `404` partway through means start again with a new session.

**Download links for a browser.** A plain link can't send an `Authorization` header.
`POST $BASE/files/download-token?filePath=…` returns a token you pass as `downloadToken=` on `/files/download`. Use
it within a minute. It covers one download, retries and `Range` resumes included, until the file is delivered.

**Move and delete.** `PUT $BASE/files` with `{"oldFilePath", "newFilePath", "oldDeviceSerial", "newDeviceSerial"}`
moves or renames, across drives too. `DELETE $BASE/files?filePaths=a.txt&filePaths=b.txt` moves items to that drive's
trash, where they can be restored. It doesn't delete them for good.

Every change made through these routes is announced on the live events stream, so open apps update without a refresh.

### Live events

`GET /api/v1/events` is a **WebSocket**, not Server-Sent Events. Every open app holds one, and it's how a change on
one device shows up on another.

Authenticate with `Authorization: Bearer <token>`, or with `?token=<token>` on the URL, since a browser's
`new WebSocket()` can't set headers. With [websocat](https://github.com/vi/websocat) on a device:

```bash
websocat -k "wss://quark.local/api/v1/events?token=<token>"
```

Each message is one JSON object with `kind`, `path`, `newPath` (on a move), `data` and `deviceSerial`. Empty fields
are left out, and no `deviceSerial` means internal storage.

The kinds, by group (`pkg/util/eventbus/eventbus.go`):

- **Files:** `upload`, `delete`, `move`, `new_folder`, `trash_changed`
- **Backups:** `backup_started`, `backup_progress`, `backup_completed`, `backup_failed`, `backup_deleted` (a backup
  deleted by hand or to make room), `backup_schedule_changed`. These go to admins only. `backup_checked`, when Quark
  finishes its own check of a drive's newest backup, goes to every signed-in account. `data.passed` is `false` when the
  check found anything wrong.
- **Drives:** `devices_changed`, when a drive is plugged in, mounted, ejected, or removed. It carries nothing, and goes
  to admins only.
- **Automatic updates:** `auto_update_settings_changed`, when an admin turns automatic updates on or off or changes the
  quiet hour. `auto_update_status_changed`, when an update run starts, waits, stages an update, finishes, or fails. Both
  go to admins only.
- **Background jobs:** `job_queued`, `job_started`, `job_progress`, `job_completed`, `job_failed`, `job_canceled`
- **Vault:** `vault_changed`, when an account's vault key or one of its items changes. See
  [Vault](/docs/vault#nerd-notes).
- **Music:** `music_library_changed`, when a drive's music library changed and is worth fetching again. `music_command`,
  when a photo frame asks your own player to play or pause (`toggle`) or skip (`next`). It names the track, and a player
  on another track ignores it. See [Music](/docs/music).
- **Accounts and settings:** `account_changed`, `access_changed`, `feature_flag_changed`,
  `public_settings_changed`, `hostname_changed`
- **Share links:** `share_links_changed`, when a public share link is created, extended, revoked, or cleaned up. It never
  carries the link's token or password.
- **Chat:** `chat_channel_changed`, `chat_key_needed`, `chat_key_granted`, `chat_message_created`,
  `chat_message_deleted`, `chat_message_edited`, `chat_reaction_changed`, `chat_read_marker_changed`, `chat_typing`,
  `chat_presence_changed`, `chat_branch_changed` (a reply in a message's side conversation was posted or deleted),
  `chat_saved_changed` (your own saved list changed), `chat_emoji_changed` (household custom chat emoji added or
  removed), `chat_nicknames_changed` (channel nicknames or member labels changed), `chat_pins_changed` (pinned messages
  in a channel changed), `chat_areas_changed` (channel areas changed), `chat_resources_changed` (channel resources
  changed), and `chat_system_notice` (a household or channel system notice was posted)
- **Chat polls:** `chat_poll_answer_changed` (someone answered a poll that shows names, or changed their answer),
  `chat_poll_answers_changed` (an anonymous poll's answers changed; it carries no answer, so fetch again), and
  `chat_poll_closed` (the author closed a poll; a poll that closes on its timer sends nothing)
- **Feeds:** `feed_changed`, when a feed is added, renamed, filed, hidden, published, or dropped. `feed_synced`, when a
  check for new articles finishes. `feed_state_changed`, when articles are marked read or starred. None of them carries
  a feed's address, which can hold a private token. See [Feeds](/docs/feeds#nerd-notes).
- **Your own account:** `upload_session_changed`, when one of the account's
  resumable uploads opens, makes progress, finishes, fails, or is canceled. It's a hint:
  `GET /api/v1/files/upload-sessions` is the source of truth.
- **Calendar:** `calendar_changed`, when an event is created, updated, or deleted. The calendar is shared, so every
  signed-in account hears it. [Calendar](/docs/calendar) is its page.
- **Photos:** `photo_index_changed`, when the library index pass starts, finishes, pauses, resumes, or reports
  progress. The message carries nothing. The status it points at is admin-only. `photo_tags_changed`, when an
  account creates, renames, or deletes one of its photo tags, or puts its tags on photos or takes them off. It only
  says to fetch `GET /api/v1/photos/tags` again. `photos_changed`, when someone changes or puts back photos' dates or
  locations. `data.photos` lists only the photos the listener can read. `albums_changed`, when a shared photo album is
  created, updated, or shared. `photo_comments_changed`, when someone adds, edits, or removes a comment or reaction on a
  shared-album photo. `map_pack_changed`, when the offline map is installed, updated, or removed. It carries nothing.
  See [Photos](/docs/photos#nerd-notes).
- **Books:** `book_library_changed`, when the library index or a book's details change. `dictionary_packs_changed`, when
  an offline dictionary pack is installed or removed. See [Books](/docs/books#nerd-notes).
- **Display speaker (Bluetooth):** `bluetooth_changed`, when paired or connected Bluetooth speakers change on the
  display host, and `bluetooth_chime`, when a speaker test chime is triggered. Both go to admins.
- **Catching up:** `resync` means you missed events (`data.dropped` says how many), so fetch again what you hold

The rules (`FilterEvent` in `pkg/util/accessutil/accessutil.go`):

- Being an admin adds nobody to these: chat messages, edits, reactions, side-conversation replies, poll events, and
  typing go only to the people in that channel. Key requests and grants go only to the members they concern. Every
  event about a direct message goes only to the people in it. `chat_presence_changed` goes only to accounts that share a
  channel or direct message with the person, not counting anonymous channels. A read marker, `chat_saved_changed`,
  `vault_changed`, `feed_state_changed`, `photo_tags_changed`, `music_command`, and `upload_session_changed` go only to
  the account they belong to. `feed_changed` and `feed_synced` do too, except for a published feed, where they reach its
  publisher, its groups, and admins. Admins hear every other event.
- `share_links_changed` goes to admins, the account that made the link, and an owner of the shared file or folder.
  `photos_changed` goes to anyone who can read at least one of the photos, and lists only those.
- Everyone else hears an event about a path only when they can read that path. A move from a place they can't read
  arrives as an `upload`, and a move to one arrives as a `delete`. `access_changed` also arrives when they could read the
  path before the change, or when it names no path.
- These go to every signed-in account: `trash_changed`, `account_changed`, `feature_flag_changed`,
  `public_settings_changed`, `hostname_changed`, `calendar_changed`, `music_library_changed`, `book_library_changed`,
  `backup_checked`, and `resync`.
- Every other backup event, `devices_changed`, and both automatic update events go to admins only. A chat channel event
  goes to that channel's members, and to admins.
- A member hears a background job's events only for a job they started, while they can still read the file it works on.
  The job's error text is left out.
- `photo_index_changed` and `map_pack_changed` name no path, so a member hears them only with read access to the whole
  internal drive.
- When sharing changes, the server reloads what you can read before it filters the next event.
- The server closes the socket when the account is turned off, deleted, promoted, or demoted. Treat a close as a cue
  to reconnect, not an error: a removed account is refused, and a changed one is filtered for its new role.
- The origin check is off on purpose, because the web app may be served from a different origin than the API. The
  token is what guards the socket.

### Architecture notes

**Single binary.** The Go backend embeds the Flutter web build at compile time and serves it alongside the API. No
separate web server is needed.

**Database.** Your files are the main data, and they live on disk as ordinary files. The database holds only what
can't: accounts and sessions, sharing, albums and favorites, job history, settings, and the search index. v0.70.0
keeps that database in PostgreSQL only. Set `QUARK_DATABASE_URL` before Quark starts. Migrations run on startup.
If a migration was cut off partway, the database is marked dirty. Quark checks on the next start whether that
migration had already landed, and carries on when it can. When it can't, it refuses to start and changes nothing.
Self-Hosting has
[that message](/docs/nerd-notes/self-hosting#quark-wont-start-this-build-of-quark-will-not-start-on-this-database).

An older install that still has `quark.db` is moved on start when PostgreSQL is empty: Quark copies the rows, checks
them, and archives the SQLite file as `quark.db.pre-postgres.bak`. `quark move-to-postgres` does the same move by
hand. The move is one-way. Content search and music search use PostgreSQL's full-text search. A snapshot backup
stores the files and one `pg_dump` of the database in a restic repository on the backup drive.
[Self-Hosting](/docs/nerd-notes/self-hosting#postgresql) has the container form.

**Device detection.** On Linux, Quark watches disks through `udisks2`. Drive health is read the same way. The
service runs as the unprivileged `quark` user.

**Web assets.** The Flutter web build serves CanvasKit and its fallback fonts from the Quark. It does not fetch them
from `gstatic`.

**Auth.** The server never sees the password: the client derives an auth key from it (Argon2id, then HKDF-SHA256),
and the server stores the SHA-256 of that key. Argon2id on the client is the slow step, so a second slow hash on the
server would add nothing. The recovery phrase works the same way: the app makes it, shows it to you once, and sends
only a key derived from it. Session tokens are 32 bytes of `crypto/rand`.

**Vault.** Every account has its own vault, and there is no master password. It opens with the sign-in password. The
app makes a random vault key and wraps it under a key derived from that password, and also under the recovery phrase
if you enter one when you set the vault up. Items are encrypted in the app with XChaCha20-Poly1305. Quark stores only
the wrapped key and the ciphertext, so it can't read a vault, and an admin can't open anyone else's. A password
change re-wraps the key. There is no admin recovery: lose both the password and the phrase and that vault is gone.
**Start over** deletes it so you can make a new one. [Vault](/docs/vault#nerd-notes) has the routes and the wraps.

**Remote access.** It is off until an admin turns it on in **Settings → Network and remote access**. It has been in
release builds since 0.55.0. Since 0.55.1, a stored flag whose enrollment never finished is not shown as on
(`DeriveAccessState` in `internal/settings/remote.go`). It works in the iPhone and Android apps. In a web browser, Quark
still works only on your home WiFi. While it is on, the server talks to a networking service on the host through its
local API. The phone apps still use their own bridge. When an admin turns it on, the Quark asks AutoButler's
provisioning service at `quark.ts.autobutler.org` for a single-use key. The in-process reverse proxy is gone. Your files
are not uploaded to AutoButler. [Remote Access](/docs/settings/remote-access#nerd-notes) has what leaves the box, the
phone pairing route, and the API.

**Updates.** A Quark device downloads a signed system update when an admin turns on **Automatic updates** or taps
**Check for updates**, and starts it at the next boot of the device. [Versions](/docs/settings/versions#nerd-notes) has
the units, the routes and the rollback. A container is updated by its image. **Restart Quark** exits without changing the
binary (`GET` and `POST /api/v1/admin/restart`, admin only). It shows only where something will start Quark again,
such as a container with `QUARK_RESTART_SUPERVISED=1`. Run a container with `--restart unless-stopped` (or under a
Kubernetes Deployment), or a restart leaves it stopped. Releases are published for Linux on `arm64` and `x86_64`.

### Where your data lives

The data directory is `/var/lib/quark/data`, on a device and in the container alike. In the container it sits inside
the `quark-data` volume.

| What                                    | Where                                                         |
| --------------------------------------- | ------------------------------------------------------------- |
| Your files, and each person's home      | `files/` in the data directory; `quark/data/files/` on drives |
| Trash                                   | `trash/` beside `files/`, on the same drive                   |
| Accounts, sharing, albums, jobs, search | The PostgreSQL database named by `QUARK_DATABASE_URL`         |
| Settings, sessions, favorites           | The same database                                             |
| Each account's vault, as ciphertext     | The same database                                             |
| HTTPS certificate and key               | `certs/` in the data directory                                |
| The keys that open your backup drives   | `restic.key` and `backup-recovery.key`, never in a backup     |
| The key behind anonymous poll answers   | `secrets/` in the data directory; never in a backup or bundle |
| Chat attachments, as ciphertext         | `chat-attachments/` in the data directory, beside `files/`    |
| Originals of photos you edited          | A hidden `.quark-originals/` folder beside each edited photo  |
| Uploads in progress                     | `tmp/upload-sessions/`, emptied on every start                |
| Logs                                    | The systemd journal (`journalctl -u quark`), or `docker logs` |

If the power goes out, an upload still in progress is lost and has to be started again, but it never shows up as a
broken file. One that finished just before the cut is either there, whole, or not there. A vault change is either
saved or not. Settings live in the database, and the trash's records and the certificate are written so a cut leaves
the previous version whole. A drive that lies about flushing, or fails outright, is a hardware failure no software can
fix.

### Development

**Prerequisites:** Go, Flutter, Make, [air](https://github.com/air-verse/air), sqlc

```bash
git clone https://github.com/autobutler-org/quark.git
cd quark
make setup      # install dev tools
make generate   # sqlc + flutter icons + sbom + widget docs
make build      # build everything
```

#### Run locally

```bash
make watch/backend          # backend with hot reload, plain HTTP on :8080
make serve/frontend         # Flutter web
make emulate/android        # Android emulator
make serve/frontend/mobile  # Flutter mobile (after the emulator is running)
```

#### Useful targets

```bash
make check          # lint (Go, Flutter, and spelling)
make format         # auto-format
make test           # unit tests
make coverage       # backend test coverage
make help           # list all targets
```

The OpenAPI document is at `http://localhost:8080/openapi.json` when the backend is running locally. `/swagger`
redirects to `/docs`.

The app's API Explorer reads a generated list, `lib/generated/api_explorer_registry.g.dart`. After you change a route or
a service that calls one, run `make generate/frontend/api-explorer` and commit the result. A method in `lib/services/`
that calls the Quark needs an `/// api:` tag, such as `/// api: GET /api/v1/version`. Without one, generation fails and
names the file and line.

### Source

- GitHub: [autobutler-org/quark](https://github.com/autobutler-org/quark)
- License: [MIT No Attribution (MIT-0)](https://github.com/autobutler-org/quark/blob/v0.70.0/LICENSE)
- Contributing: [CONTRIBUTING.md](https://github.com/autobutler-org/quark/blob/v0.70.0/CONTRIBUTING.md)
