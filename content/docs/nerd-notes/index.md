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

These notes match Quark 0.69.0.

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
- [Music](/docs/music): the songs already on your drives, in one library
- [Calendar](/docs/calendar): one shared calendar for the household
- [Docs](/docs/docs#nerd-notes): writing documents on your Quark
- [Sheets](/docs/sheets#nerd-notes): spreadsheets
- [Sheets formulas](/docs/sheets/formulas#nerd-notes): the functions a spreadsheet can use
- [Slides](/docs/slides#nerd-notes): slide decks
- [Books](/docs/books#nerd-notes): every PDF and EPUB on your Quark, in one list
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

[Self-Hosting](/docs/nerd-notes/self-hosting#nerd-notes) is the long guide for a Linux computer or a container you
already run. A Quark device needs no install. [Getting Started](/docs/start/getting-started) covers that first evening.

## If something goes wrong

A page that will not open, or a file that seems missing, is on [Help](/docs/help). A message from an install is on
[Self-Hosting](/docs/nerd-notes/self-hosting).

## Related

- [Self-Hosting](/docs/nerd-notes/self-hosting): running Quark on a computer you already have
- [Getting Started](/docs/start/getting-started): the first evening with a Quark device
- [Remote Access](/docs/settings/remote-access): using the phone apps away from home
- [Vault](/docs/vault): passwords, opened with the password you already sign in with
- [Calendar](/docs/calendar): the shared household calendar
- [Books](/docs/books): PDFs and EPUBs, gathered into one list
- [Security Guide](/docs/help/security-guide): what every owner should do
- [Versions](/docs/settings/versions): which Quark version these docs describe

## Nerd Notes

Checked against quark v0.69.0: the container image's settings, the route and event lists, the upload and download
recipes, the rate limits, and the database notes, each against the source and `docs/swagger/swagger.yaml` at that
tag. The recipes were last run end to end on v0.59.0.

### Stack

| Layer      | Technology                                                             |
| ---------- | ---------------------------------------------------------------------- |
| Backend    | Go + [Gin](https://github.com/gin-gonic/gin)                           |
| Frontend   | [Flutter](https://flutter.dev) (web, iOS, Android, Linux desktop)      |
| Database   | SQLite via [modernc.org/sqlite](https://pkg.go.dev/modernc.org/sqlite) |
| Migrations | [golang-migrate](https://github.com/golang-migrate/migrate)            |
| DB queries | [sqlc](https://sqlc.dev)                                               |
| API docs   | [Swagger/swag](https://github.com/swaggo/swag)                         |

The backend is a single Go binary that serves the REST and WebSocket API and the Flutter web build. Every start runs
any database migrations the new version brings.

There is no AI in Quark. The binary and the apps carry no models, and nothing calls an AI service.

### On a Quark device

The device runs Quark as a systemd service (`quark serve`), set up by `quark install`. It serves HTTPS on `:443` with
a self-signed certificate it generates on first boot. To serve your own certificate instead, give `quark serve`
`--tls-cert` and `--tls-key` (or `QUARK_TLS_CERT` and `QUARK_TLS_KEY`). Open `https://quark.local` (or your
hostname) and expect a certificate warning. [Getting Started](/docs/start/getting-started) explains why.

On first boot, the web UI shows a setup screen. Create your owner account there. A container shows that same screen.

### With Docker

Every release publishes an image to the GitHub Container Registry, for `linux/amd64` and `linux/arm64`:

| Tag                                   | What it is                                           |
| ------------------------------------- | ---------------------------------------------------- |
| `ghcr.io/autobutler-org/quark:0.69.0` | One release. The tag is the version without the `v`  |
| `ghcr.io/autobutler-org/quark:latest` | The newest release. It moves when a release goes out |

The image doesn't build Quark. It downloads that release's Linux archive, checks it against the release's checksums,
and copies the binary in. So the container runs the same binary as a Quark device.
[Self-Hosting](/docs/nerd-notes/self-hosting#nerd-notes) is the long guide. This is the short recipe.

With `docker run`:

```bash
docker run -d --name quark --restart unless-stopped -p 8080:8080 \
  -e QUARK_RESTART_SUPERVISED=1 \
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
    ports:
      - "8080:8080"
    volumes:
      - quark-data:/var/lib/quark

volumes:
  quark-data:
```

Then `docker compose up -d`. Either way, open `http://localhost:8080` and you get the setup screen. Pin a version tag
instead of `latest` if you want to choose when the image changes.

What the image expects:

- **One volume, at `/var/lib/quark`.** Mount the whole folder, not just `data/` inside it. `data/` holds the database
  and every file you upload, remote-access state sits beside `data/`, and `bin/` holds updates you install from
  Settings. For a folder on the host, use an absolute path owned by uid 999: `sudo chown -R 999:999 /path/to/quark`.
  [Self-Hosting](/docs/nerd-notes/self-hosting#mount-the-whole-varlibquark) names each directory.
- **One port, `8080`.** It's plain HTTP. Put a reverse proxy in front for HTTPS, and don't expose 8080 to the
  internet.
- **The user it ships with.** The container runs as `quark` (uid 999). Don't pass `-u` or `user:`: Quark keeps its
  data in `/var/lib/quark` only when the user is named `quark`. A uid the image doesn't know, such as `-u 1000`,
  stops Quark from starting at all (`mkdir /quark: permission denied` in `docker logs`), and the container restarts
  in a loop. A user with a home folder, such as root, starts with its data outside the volume, so Quark comes up
  empty. A numeric `999` is fine where a platform needs one.
- **A restart policy.** Quark exits to finish an update from Settings, or when an admin uses **Restart Quark**, so
  it needs `unless-stopped` or `always` to come back. `QUARK_RESTART_SUPERVISED=1` tells Quark that something will
  start it again, which shows **Restart Quark** in **Settings → Updates**. The image can't see its own restart
  policy, so it doesn't set this. Without a restart policy, leave it unset, or that button stops Quark for good.

The image already sets `PORT=8080`, `QUARK_INSECURE=true`, `QUARK_UPDATE_DIR=/var/lib/quark/bin` and
`GIN_MODE=release`. You set nothing for a basic install. These are the ones you might add:

| Variable                   | When to set it                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `QUARK_TRUSTED_PROXIES`    | Behind a reverse proxy: its IP or range, so sign-in limits apply per real client    |
| `QUARK_DB_BACKEND`         | `postgres` to keep the database in PostgreSQL instead of SQLite                     |
| `QUARK_DATABASE_URL`       | The `postgres://` URL of an empty database, with `QUARK_DB_BACKEND=postgres`        |
| `QUARK_INSECURE`           | `false`, with `HTTPS_PORT` (such as `8443`), to serve Quark's own self-signed HTTPS |
| `QUARK_TLS_CERT`           | With `QUARK_TLS_KEY` and `QUARK_INSECURE=false`: your own PEM certificate and key   |
| `QUARK_RESTART_SUPERVISED` | `1` beside a restart policy, so an admin can use **Restart Quark**                  |

The entrypoint is `quark` and the default command is `serve`, so other commands work too:

```bash
docker run --rm ghcr.io/autobutler-org/quark:latest version
```

USB drives need `--privileged`, which gives the container power over the host's devices. Without it, a drive is
still listed, but its card says "Quark can't reach this drive until it restarts." and it can't be mounted.
[Self-Hosting](/docs/nerd-notes/self-hosting#in-a-container) covers that, bind mounts, proxies, PostgreSQL and
Kubernetes in full. To run your own build instead, see [Development](#development).

### Authentication

All endpoints require a session token except `/auth/setup`, `/auth/salt`, `/auth/login`, `/auth/status`, and a few
other sign-in routes. HTTP Basic works too, with the auth key below as the password.

The password never leaves the client. The app asks for the account's salt, derives a 32-byte auth key from the
password, and sends that instead:

```bash
# Get the account's salt
curl -s 'http://localhost:8080/api/v0/auth/salt?username=you'
# → {"salt":"<base64, 16 bytes>","legacy":false,"legacyRecovery":false}

# Login with the derived auth key
curl -s -X POST http://localhost:8080/api/v0/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"you","authKey":"<base64 auth key>"}'
# → {"token":"<64-char hex token>","legacyRecovery":false}

# Use the token
curl http://localhost:8080/api/v0/health \
  -H "Authorization: Bearer <token>"
```

The key is `HKDF-SHA256(Argon2id(password, salt, t=3, m=64 MiB, p=1), info="auth")`, sent as standard base64. The
`quark` binary derives it for you and prints only the key. It asks for the password without echoing it:

```bash
KEY="$(quark auth-key --host http://localhost:8080 -u you)"
curl -u "you:$KEY" http://localhost:8080/api/v0/auth/sessions
```

In the container, run it there: `docker exec -it quark quark auth-key --host http://localhost:8080 -u you`. A login
with a raw `password` and no `authKey` gets a `426`: only an app from before auth keys sends one. The examples use
`http://localhost:8080`, the local dev server. On a device the base URL is `https://quark.local`, and `curl` needs
`-k` because the certificate is self-signed. The product's
[docs/auth.md](https://github.com/autobutler-org/quark/blob/v0.69.0/docs/auth.md) has the full flow.

The server stores the SHA-256 of the auth key, not the password. Session tokens are 32 bytes from `crypto/rand` (64
hex characters). A session lasts 30 days without use, and at most 90 days from sign-in (`sessionDuration` and
`SessionMaxLifetime` in `pkg/util/authutil/service.go`). Pass the token as `Authorization: Bearer <token>` or as a
`session` cookie.

### Key endpoints

| Method | Path                                             | What it does                                             |
| ------ | ------------------------------------------------ | -------------------------------------------------------- |
| GET    | `/api/v0/health`                                 | System health (CPU, memory, disk, temperature, database) |
| GET    | `/api/v0/files`                                  | List files                                               |
| POST   | `/api/v0/files/upload/{rootDir}`                 | Upload files to a directory                              |
| GET    | `/api/v0/storage/devices/status`                 | List storage devices                                     |
| PATCH  | `/api/v0/storage/devices/rename?serial={serial}` | Rename a device                                          |
| GET    | `/api/v0/version`                                | Installed version                                        |
| POST   | `/api/v0/version/update`                         | Update to a given release (admin)                        |

Every route sits under `/api/v0/`. The `v0` is part of the path, so keep it in your scripts. The full parameter list
for every route is in Swagger at `/swagger` on your Quark. The same reference is in the app, under
**Settings → About → API Explorer**: browse every route, and try one signed in as yourself, with your own
permissions. Anything other than a `GET` asks before it is sent, because it really changes things. This page
covers what Swagger can't show, plus the routes that have no feature page of their own.

**Document previews** (v0.56.0, slides in v0.58.0) are read-only, and none of them is admin-only. Each one
needs read access on the file and writes nothing:

- `GET /api/v0/previews/document` streams a `.docx`, `.docm`, `.odt`, or `.rtf` as blocks, one JSON line each. It
  is what the read-only document viewer shows. Swagger's text names only the first three; the reader in
  `pkg/util/docreadutil` takes `.rtf` too. Nothing in the document is run or fetched.
- `GET /api/v0/previews/part` returns one image that stream names.
- `GET /api/v0/previews/properties` returns the title, author, and counts a file saved for itself. It reads the
  metadata entry, not the body. The extensions are the ones `formatForName` in `pkg/util/docpropsutil/helpers.go`
  accepts: `.docx`, `.docm`, `.dotx`, `.dotm`, `.pptx`, `.pptm`, `.ppsx`, `.potx`, `.xlsx`, `.xlsm`, `.xltx`,
  `.xltm`, `.odt`, `.ott`, `.odp`, `.otp`, `.ods`, `.ots`, and `.rtf`.
- `GET /api/v0/previews/slides` turns a `.pptx`, `.pptm`, or `.ppsx` into `.qslide` JSON for the read-only
  presentation viewer. It is what opening the deck as Quark slides would write, but nothing is saved beside the
  file. Pictures are named `part:ppt/media/…`, and `/previews/part` serves them. Macros are never opened. The
  `X-Quark-Import-Warnings` header counts what the import left out or approximated. A server busy converting other
  documents answers `503`.

Calendar, Books, and Music are not in this table. [Calendar](/docs/calendar), [Books](/docs/books#nerd-notes), and
[Music](/docs/music) have their own pages. The photo routes, such as `/api/v0/photos`, `/api/v0/albums`, and
`/api/v0/thumbnails`, are on [Photos](/docs/photos#nerd-notes).

### Moving files with the API

The recipes below assume two variables. On a device, `curl` needs `-k` for the self-signed certificate:

```bash
BASE=https://quark.local/api/v0
AUTH="Authorization: Bearer <token>"
```

Paths are relative to the top of your files. Without a `serial`, a request works on internal storage. Add
`serial=<serial>` to work on a USB drive (`GET /api/v0/storage/devices/status` lists the serials). Listing with
`GET /api/v0/files?rootDir=<folder>` and no `serial` merges every drive. You only see what you can read: anything
else answers `404`. Uploads, moves and deletes need write access to the folder.

**Upload a file:**

```bash
curl -k -X POST "$BASE/files/upload/Documents?keepBoth=true" -H "$AUTH" -F files=@report.pdf
# → {"paths":["<where each file landed>"]}
```

A name that's already taken is a `409`, unless you pass `overwrite=true` to replace it or `keepBoth=true` to land as
`report_(1).pdf`. The form field is `files`, plural. A part under any other name is skipped. If the body has no
`files` part, Quark answers `400`:

```json
{ "error": "no files in upload; send each file as a multipart part named files", "landed": [] }
```

Every upload error carries `landed`: the paths saved before the batch stopped. A `409` for a taken name is
`{"error":"vfs: conflict","landed":[…]}`. When a multi-file upload fails partway, resend only the files `landed`
doesn't list.

A body that also contains a `files` part answers `200`, and only the `files` parts are saved. A `files` part with
empty contents still counts: a new empty file is a file. Add more `-F files=@…` parts to send several files at once.

**Download a folder as a zip:**

```bash
curl -k -OJ --retry 5 "$BASE/files/download?filePath=Photos/2024" -H "$AUTH"
```

A folder is zipped as it streams, so an interrupted zip starts over. When every zip slot is busy for 10 seconds, Quark
answers `503` with a `Retry-After` header, which `--retry` honors. A single file downloads as itself and supports
`Range` requests, so `curl -C -` resumes it. Add `format=jpeg` to get a TIFF, BMP, or raw photo as a JPEG. A HEIC is
served as stored (quark #3915). For a JPEG of one, fetch `/api/v0/thumbnails/<path>?size=lg` (400 pixels) or
`?size=preview` (the whole photo, up to 2048 pixels on its long edge). Both exist only where Quark or an app could
make one, and answer `404` otherwise.

**Location in photos that leave.** Since v0.68.0 a zip does not carry the GPS tags of the JPEG, PNG, and WebP photos
in it. The stored files are never changed. The rule, from `pkg/util/usersettingsutil/download_strip.go`:

- A folder zip, a selection zip, and a download made with a `downloadToken` follow the account's settings:
  `removeDownloadLocation` (on unless turned off) and `removeDownloadCamera` (off unless turned on), both on
  `GET` and `PUT /api/v0/settings/me`. That `PUT` replaces the settings whole, so send every field you want kept.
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

`GET /api/v0/events` is a **WebSocket**, not Server-Sent Events. Every open app holds one, and it's how a change on
one device shows up on another.

Authenticate with `Authorization: Bearer <token>`, or with `?token=<token>` on the URL, since a browser's
`new WebSocket()` can't set headers. With [websocat](https://github.com/vi/websocat) on a device:

```bash
websocat -k "wss://quark.local/api/v0/events?token=<token>"
```

Each message is one JSON object with `kind`, `path`, `newPath` (on a move), `data` and `deviceSerial`. Empty fields
are left out, and no `deviceSerial` means internal storage.

The kinds, by group (`pkg/util/eventbus/eventbus.go`):

- **Files:** `upload`, `delete`, `move`, `new_folder`, `trash_changed`
- **Backups:** `backup_started`, `backup_progress`, `backup_completed`, `backup_failed`, `backup_deleted` (a backup
  deleted by hand or to make room), `backup_schedule_changed`. These go to admins only.
- **Background jobs:** `job_queued`, `job_started`, `job_progress`, `job_completed`, `job_failed`, `job_canceled`
- **Vault:** `vault_changed`, when an account's vault key or one of its items changes. See
  [Vault](/docs/vault#nerd-notes).
- **Music:** `music_library_changed`, when a drive's music library changed and is worth fetching again. See
  [Music](/docs/music).
- **Accounts and settings:** `account_changed`, `access_changed`, `feature_flag_changed`,
  `public_settings_changed`, `hostname_changed`
- **Chat:** `chat_channel_changed`, `chat_key_needed`, `chat_key_granted`, `chat_message_created`,
  `chat_message_deleted`, `chat_message_edited`, `chat_reaction_changed`, `chat_read_marker_changed`, `chat_typing`,
  and `chat_branch_changed` (a reply in a message's side conversation was posted or deleted)
- **Chat polls:** `chat_poll_answer_changed` (someone answered a poll that shows names, or changed their answer),
  `chat_poll_answers_changed` (an anonymous poll's answers changed; it carries no answer, so fetch again), and
  `chat_poll_closed` (the author closed a poll; a poll that closes on its timer sends nothing)
- **Your own account:** `feed_changed`, when the account subscribes to, renames, files, or drops a feed. It never
  carries the feed's address, which can hold a private token. `upload_session_changed`, when one of the account's
  resumable uploads opens, makes progress, finishes, fails, or is canceled. It's a hint:
  `GET /api/v0/files/upload-sessions` is the source of truth.
- **Calendar:** `calendar_changed`, when an event is created, updated, or deleted. The calendar is shared, so every
  signed-in account hears it. [Calendar](/docs/calendar) is its page.
- **Photos:** `photo_index_changed`, when the library index pass starts, finishes, pauses, resumes, or reports
  progress. The message carries nothing. The status it points at is admin-only. `photo_tags_changed`, when an
  account creates, renames, or deletes one of its photo tags, or puts its tags on photos or takes them off. It only
  says to fetch `GET /api/v0/photos/tags` again. See [Photos](/docs/photos#nerd-notes).
- **Catching up:** `resync` means you missed events (`data.dropped` says how many), so fetch again what you hold

Books has no event of its own. [Books](/docs/books#nerd-notes) builds its list on each request.

The rules (`FilterEvent` in `pkg/util/accessutil/accessutil.go`):

- Being an admin adds nobody to these: chat messages, edits, reactions, side-conversation replies, poll events, and
  typing go only to the people in that channel. Key requests and grants go only to the members they concern. Every
  event about a direct message goes only to the people in it. A read marker, `vault_changed`, `feed_changed`,
  `photo_tags_changed`, and `upload_session_changed` go only to the account they belong to. Admins hear every other
  event.
- Everyone else hears an event about a path only when they can read that path. Trash changes, account and settings
  changes, hostname changes, `calendar_changed`, `music_library_changed`, and `resync` go to every signed-in account.
  Backup events go to admins only. A chat channel event goes to that channel's members, and to admins.
- When sharing changes, the server reloads what you can read before it filters the next event.
- The server closes the socket when the account is turned off, deleted, promoted, or demoted. Treat a close as a cue
  to reconnect, not an error: a removed account is refused, and a changed one is filtered for its new role.
- The origin check is off on purpose, because the web app may be served from a different origin than the API. The
  token is what guards the socket.

### Architecture notes

**Single binary.** The Go backend embeds the Flutter web build at compile time and serves it alongside the API. No
separate web server is needed.

**Database.** Your files are the main data, and they live on disk as ordinary files. The database holds only what
can't: accounts and sessions, sharing, albums and favorites, job history, settings, and the search index. By default
that's SQLite, in `quark.db` in the data directory. Migrations run on startup, so an upgrade needs no manual step.
If a migration was cut off partway, the database is marked dirty. Since v0.67.0 Quark checks on the next start
whether that migration had already landed, and carries on when it can. When it can't, it refuses to start and
changes nothing. Self-Hosting has
[that message](/docs/nerd-notes/self-hosting#quark-wont-start-this-build-of-quark-will-not-start-on-this-database).

To keep it in PostgreSQL instead, set `QUARK_DB_BACKEND=postgres` and
`QUARK_DATABASE_URL=postgres://user:password@host:5432/quark` before Quark starts. A new PostgreSQL install starts
empty. To move an existing SQLite install across, stop the service and run `quark move-to-postgres`. It copies every
table into an empty PostgreSQL database in one transaction, checks the row counts, and never changes the SQLite
file. It is one-way. `quark bundle export` and `quark bundle import` start a new install from an old one, on either
database.

Content search works on both: FTS5 on SQLite, PostgreSQL's full-text search on PostgreSQL, which ranks results a little
differently. Snapshot backups work on both too. On PostgreSQL a snapshot copies your files and its manifest, but not
`chat_backup.db`, `vault_items_backup.db`, or `library_backup.db`: the chat, the vault, and albums and favorites are in
the database, so back it up with `pg_dump`. Music search still answers `501` on PostgreSQL, and the database is chosen
with environment variables only. The product's
[docs/architecture/data.md](https://github.com/autobutler-org/quark/blob/v0.69.0/docs/architecture/data.md) has the
list. [Self-Hosting](/docs/nerd-notes/self-hosting#postgresql) has the container form.

**Device detection.** On Linux, Quark finds its own disk from `/proc/mounts` and USB drives from
`/sys/bus/usb/devices`. The service runs as the unprivileged `quark` user. It mounts and unmounts drives through a
sudoers rule `quark install` writes. The rule allows `mount` and `umount` only under `/var/lib/quark/data/mounts`,
plus three fixed helpers: one for SSH access, one for renaming the machine, and one that reads a drive's health.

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

**Remote access.** It is off until an admin turns it on in **Settings → Network**. It has been in release builds
since 0.55.0. Since 0.55.1, a stored flag whose enrollment never finished is not shown as on
(`DeriveAccessState` in `pkg/util/remoteutil/remoteutil.go`). It works in the iPhone and Android apps. In a web
browser, Quark still works only on your home WiFi. While it is on, a private-network node built into the `quark`
binary joins a network AutoButler coordinates. When an admin turns it on, the Quark asks AutoButler's provisioning
service at `quark.ts.autobutler.org` for a single-use key. Requests that arrive over that network are passed to Quark
over loopback. Nothing is opened on your router, and your files are not uploaded to AutoButler. The node's state
sits beside `data/` under `/var/lib/quark`, so a container has to keep that whole folder.
[Remote Access](/docs/settings/remote-access#nerd-notes) has what leaves the box, the phone pairing route, and the
API.

**Updates.** Quark never updates itself, and there's no automatic-update switch. An admin picks a version under
**Update Quark to version** in **Settings → Updates** and taps **Start update**, or calls
`POST /api/v0/version/update`. Quark downloads the release archive for its platform and checks it against the
checksums file the release publishes. A missing checksums file, a missing entry, or a mismatch stops the update. It
fetches only from `quarkrelease.blob.core.windows.net`, `github.com`, and `objects.githubusercontent.com`. Releases
are published for Linux on `arm64` and `x86_64`.

Once the archive checks out, Quark renames the new binary over the running one in one atomic step and exits, and
systemd starts it again. Expect a short outage. **Restart Quark**, under **Maintenance** in **Settings → Updates**,
exits the same way without changing the binary (`GET` and `POST /api/v0/admin/restart`, admin only). It shows only
where something will start Quark again: the installed Linux service, or a container with
`QUARK_RESTART_SUPERVISED=1`. A restart, a repair, and an update can't run at once: the second answers `409`.

Before every start, the systemd unit runs `quark install --system-only` as root. So a release that changes the
service account, the sudoers rule, the unit, the security-update settings, or the kernel hold reaches your device on
the restart that finishes the update.

In the container, the update is written to `/var/lib/quark/bin` in the data volume, and runs on the next start when
it's newer than the image's own binary. A newer image wins over an older update in the volume. Quark exits to finish
an update or a restart, so run the container with `--restart unless-stopped` (or under a Kubernetes Deployment), or
it stays stopped.

Separately, `quark install` turns on Debian security-only unattended upgrades and holds the kernel and board
packages at the version the device booted.

### Where your data lives

The data directory is `/var/lib/quark/data`, on a device and in the container alike. In the container it sits inside
the `quark-data` volume.

| What                                    | Where                                                             |
| --------------------------------------- | ----------------------------------------------------------------- |
| Your files, and each person's home      | `files/` in the data directory; `quark/data/files/` on drives     |
| Trash                                   | `trash/` beside `files/`, on the same drive                       |
| Accounts, sharing, albums, jobs, search | `quark.db` in the data directory, or your PostgreSQL database     |
| Settings, sessions, favorites           | The same database                                                 |
| Each account's vault, as ciphertext     | The same database; on SQLite, snapshot backups copy it as is      |
| Remote-access state                     | Beside `data/`, under `/var/lib/quark`, once an admin turns it on |
| HTTPS certificate and key               | `certs/` in the data directory                                    |
| The key behind anonymous poll answers   | `secrets/` in the data directory; never in a backup or bundle     |
| Chat attachments, as ciphertext         | `chat-attachments/` in the data directory, beside `files/`        |
| Originals of photos you edited          | A hidden `.quark-originals/` folder beside each edited photo      |
| Uploads in progress                     | `tmp/upload-sessions/`, emptied on every start                    |
| Logs                                    | The systemd journal (`journalctl -u quark`), or `docker logs`     |

If the power goes out, an upload still in progress is lost and has to be started again, but it never shows up as a
broken file. One that finished just before the cut is either there, whole, or not there. A vault change is either
saved or not. Settings live in the database, and the trash's records and the certificate are written so a cut leaves
the previous version whole. A drive that lies about flushing, or fails outright, is a hardware failure no software can
fix.

### Development

**Prerequisites:** Go, Flutter, Make, [air](https://github.com/air-verse/air), sqlc, swag

```bash
git clone https://github.com/autobutler-org/quark.git
cd quark
make setup      # install dev tools
make generate   # sqlc + swag + flutter icons + sbom + widget docs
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

Swagger UI is at `http://localhost:8080/swagger` when the backend is running locally.

### Source

- GitHub: [autobutler-org/quark](https://github.com/autobutler-org/quark)
- License: [MIT No Attribution (MIT-0)](https://github.com/autobutler-org/quark/blob/v0.69.0/LICENSE)
- Contributing: [CONTRIBUTING.md](https://github.com/autobutler-org/quark/blob/v0.69.0/CONTRIBUTING.md)
