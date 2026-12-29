---
title: Music
description: Browse and play the songs among your files, build playlists, and keep listening while you do other things
navigation:
  title: Music
  order: 1
---

# Music

Music gathers the songs already on your Quark into one library. You don't move anything. Quark looks through the
audio files on your drives, reads the title, artist, album, and genre saved inside each one, and lists them for you.

Quark builds the library from what is in the files, on the Quark itself, without looking anything up online. A song with
no details saved inside it is listed by its file name. The one thing Quark can look up is [a song's
lyrics](#finding-lyrics-online). That is off until an admin turns it on, and then it happens only when you ask.

## How to use it

1. Open the app menu and tap **Music**. It sits beside **Photos**.
2. You land on **Songs**. Each song shows its cover, title, artist, album, and length.
3. Tap a song to play it. It opens in the audio player.
4. Tap the player's back button to go back to Music. The song keeps playing, in a small bar at the bottom of the app.

To add music, put audio files anywhere in [Files](/docs/files). Music picks them up on its own, usually within
moments, and drops a song when its file is deleted. You don't need to refresh.

![The Music page on Songs. A search box sits at the top, with the
Songs, Albums, Artists and Genres tabs under it, and each song is
listed with its cover, title, artist, album and length.](/assets/docs/music-overview.webp){width="1600" height="1013"}

## Songs, Albums, Artists, Genres, Playlists

Five tabs sit across the top of Music. Two more, **Composers** and **Works**, show when you have
[classical music](#classical-music).

- **Songs** lists every song, in album order. Once you have played a few, **Recently played** and **Most played** show
  at the top. They are yours alone.
- **Albums** shows a card for each album: its cover, title, artist, year, and how many songs it holds. Tap an album
  to see its songs in track order. The back arrow returns to **Albums**.
- **Artists** lists each artist with how many albums and songs they have. Tap an artist to see their **Albums**, or
  switch to **Songs** for everything by them.
- **Genres** lists each genre with how many songs carry it. Tap a genre to see only those songs, under a **Genre:**
  chip. Tap the chip's clear button to see every song again.
- **Playlists** lists the playlists you have made. See [Playlists](#playlists).

An album's artist is the "album artist" saved in the file. When a file has none, Quark uses the song's own artist.

Covers come from the picture saved inside the song, or from a `cover.jpg` or `folder.jpg` picture in the same folder.
A song with neither shows a plain disc.

## Playing

The songs after the one you tapped play next, in the order they were listed. The player has **Previous**, **Next**,
**Shuffle**, and **Repeat**, which goes from off to all songs to one song.

- **Queue**, in the player's top bar, shows what is coming up. See [The queue](#the-queue).
- **The bar at the bottom** stays on every page, with pause, next, and stop. Tap the song's title to open the full
  player. After you close and reopen the app, the bar is still there, paused on the same song. **Stop** puts it away.
- **Lock screen and media keys.** In the phone apps, music keeps playing with the screen off, with controls on the lock
  screen. The media keys on a keyboard work too.
- **Lyrics** shows the words when the song has them. See [Lyrics](#lyrics).
- **No gaps.** In the iPhone, Android, and Linux apps, songs that run into each other on an album play without a gap. In
  a web browser there is still a short one.

Two settings shape the sound. Both are in **Settings → Apps**, and both apply to the device you are on.

- **Music volume leveling** keeps one song from being much louder than the next. It works for songs that have loudness
  values saved inside them by a tagging app. It starts **Off**.
- **Equalizer** turns the bass, middle, and treble up or down, with ready-made choices such as **More bass** and
  **Clearer voices**.

### The queue

To add a song, open its three-dot menu and tap **Play next** or **Add to queue**. Songs you add play first. After them
come the rest of the album or list you started from. **Clear queue** takes out the songs you added by hand.

**Play order**, at the top of the queue, sets how the rest is mixed:

- **In order** plays songs in their original order.
- **Shuffle** mixes all of them, and repeats none until every song has played.
- **Fewer repeats** puts songs you haven't heard recently first.
- **Shuffle albums** plays whole albums, in a random order.

**Shuffle again** makes a new mix, and **Undo** takes back your last change. **Save as playlist** keeps the queue as a
playlist. **Played earlier** lists what you have already heard, so you can go back to it.

### Lyrics

Tap **Lyrics** in the player. Quark shows the words when they are saved inside the song, or in a file of the same name
beside it, such as `Song.lrc` beside `Song.mp3`. On a phone they fill the screen. On a wide screen they sit beside the
player.

Timed lyrics follow the song, and tapping a line jumps to it. If you scroll ahead, they wait for you. Tap **Back to
current line** to catch up.

**Adding, editing, and removing lyrics** (since v0.75.0): if you are allowed to change the track's folder, a song with
no lyrics offers **Add lyrics** and a song with lyrics offers an edit button. Both open the lyrics editor, where you can
type, paste, fix, or remove the lyrics. Quark saves or trashes the `.lrc` file beside the song and never modifies the
audio file.

### Finding lyrics online

Quark can ask LRCLIB, a free public lyrics library, for the words to a song that has none. This is off to begin with,
and an admin turns it on for the whole Quark: open **Settings → Apps**, find **Online lyrics**, and
turn on **Look up lyrics online**.

1. Play a song with no lyrics, tap **Lyrics**, then **Find lyrics online**.
2. Check the title, artist and album. Fix any that are wrong.
3. Tap **Send and search**.
4. Read what comes back, then tap **Save**. Quark keeps the words in a file beside the song, and doesn't ask again.

Quark sends LRCLIB only the song's title, artist, album and length. Your music file, its name, and your account are
never sent. As with any website, LRCLIB can see your home's internet address. Nothing is sent when you play a song or
open **Lyrics**, only when you tap **Send and search**.

## Playlists

1. Open the **Playlists** tab and tap **New playlist**. Give it a name and tap **Create**.
2. Find a song or an album, open its three-dot menu, and tap **Add to playlist**.
3. Open the playlist to play it, drag songs into a new order, or take one out.

**Rename** and **Delete** are on the playlist too. Deleting a playlist never deletes the songs in it. If a song's file
is deleted, it stays in the list marked **Missing file** until you remove it.

Your playlists are yours alone. Other people on your Quark don't see them.

### Smart playlists

A smart playlist fills itself. You set the rules, such as jazz from before 1975, and the songs that fit are always in
it.

1. On the **Playlists** tab, tap **New smart playlist**.
2. Pick a quick starter, such as **Played in the last month**, **Recently added** or **Never played**, or add rules of
   your own. Rules can use the genre, year, artist, play count, folder and more.
3. Choose whether a song has to fit all of the rules or any of them. You can set the order and a limit too. The number
   of songs that match shows as you go.
4. Tap **Save**.

Open it and tap **Edit rules** to change it. **Save as playlist** makes an ordinary playlist from the songs in it now,
which then stays as it is.

Rules can also use favorites and star ratings. Quark's own app has no button for those yet, so they only come from a
[music app](#listening-in-another-music-app) that can set them.

### Moving playlists in and out

- **Import**, on the **Playlists** tab, reads a playlist file from another music player: `.m3u`, `.m3u8`, `.pls` or
  `.xspf`. Quark looks for each song among the ones you can open, even if it has moved to another folder. Then it tells
  you how many it found, and names the ones it didn't. Importing brings in the list, not the music.
- **Export**, in a playlist's menu, downloads it in a format other players can open. **Standard playlist (.m3u8)** suits
  most of them.

## Classical music

When your files say who composed a piece, Music gains two tabs: **Composers** and **Works**.

- Tap a composer to see their works.
- Tap a work to see every recording of it you have, side by side. **Play whole work** plays all of a recording's
  movements in order.
- Tap a performer's name to see everything that conductor, soloist or ensemble plays on.

This all comes from the details saved in your files. If a piece isn't grouped the way you expect, its file is most
likely missing its work or movement name, which a tagging app can add.

## Listening in another music app

You can play your Quark's music in a music app made for home servers, such as Symfonium on Android or Amperfy on iPhone.

1. In Quark, open **Settings → Account** and find **Music player apps**.
2. Tap **Add music app**. Give the device a name, and type your Quark password to confirm it's you.
3. Quark shows an address, your username and a new password made for that app. Copy the password now, because it is
   shown only once.
4. In the music app, add a server of the kind called **Subsonic** and type those in.

The app sees only the music and playlists you can see. Its password works for music and nothing else. To cut an app off,
delete it from the same list.

- **It works at home, or through [Remote access](/docs/settings).** Quark refuses these apps when they come straight
  from a public internet address.
- **iPhone and iPad apps need an address with a trusted certificate**, which Remote access gives you. Android apps such
  as Symfonium can be told to trust your Quark's own certificate.

## Fixing a song's details

Open a song's three-dot menu and tap **Edit info** to change its title, artist, album artist, album, genre, year, and
track and disc numbers. An album's menu has the same choice, for all of its songs at once. Tap **Save**.

Quark writes the change into the music file itself, so other music apps see it too. It works on MP3, FLAC, OGG, Opus, and
M4A files that you are allowed to change. For other kinds, **Edit info** is grayed out. It doesn't change cover pictures.

## Searching

Type into the **Search music…** box above the tabs. Quark matches the word against titles, artists, albums, and
genres, and lists the best matches first. Under each result is the detail that matched. Tap a result to play it.
Clear the box to get the tabs back.

Nothing found shows **No matches**.

## Which files count

Music lists these kinds of audio file: MP3, FLAC, OGG, Opus, M4A, AAC, WAV, and WMA.

Audiobooks are kept apart. An `.m4b` file, or a folder that makes up one audiobook, shows in [Books](/docs/books)
instead.

Quark doesn't convert audio. In a web browser, whether a song plays depends on the browser. If a song won't play, the
player says "Unable to play this audio file. The format may not be supported by this browser." See [File types](/docs/files/file-types#video-and-audio).

## Who sees what

Each person sees only the songs they are allowed to open. A song in someone else's private folder stays out of your
Music, and out of your search. Songs in a shared folder show for everyone the folder is shared with.

A photo slideshow in [Photos](/docs/photos) can play one of your albums behind the pictures.

## If something goes wrong

- **"No music yet."** Quark has found no audio files you can open. Add some in [Files](/docs/files). If you are an
  admin, the page also has a **Scan music** button that looks through every drive again.
- **"Scanning your music."** Quark is looking through your drives. The songs appear on their own when it finishes.
- **A song is missing.** Check that its file is one of the kinds listed above, and that you can open its folder in
  Files. An admin can run the scan again with **Rescan music library**, in
  **Settings → Updates and maintenance**. See [Settings](/docs/settings).
- **A song is under the wrong album or artist.** Quark shows what is saved inside the file. Fix it with
  **Edit info**, on the song's three-dot menu.
- **Lyrics says there are none.** Tap **Add lyrics** in the player (if you can edit that folder) to type or paste them,
  put a `.lrc` or `.txt` file with the song's name beside it (`Song.lrc` beside `Song.mp3`), or
  [find them online](#finding-lyrics-online).
- **There is no "Find lyrics online" button.** An admin hasn't turned on **Look up lyrics online**.
- **An imported playlist is missing songs.** Those songs aren't on your Quark, or you can't open them. Add the files to
  [Files](/docs/files), then import the playlist again.
- **A song you know is missing from search.** Search matches titles, artists, albums, and genres. Capitals and
  accents do not have to match.

## Related

- [Files](/docs/files): where your audio files live, and how to upload them
- [File types](/docs/files/file-types): the audio player, and which files open in Quark
- [Videos](/docs/videos): films and shows, in a page of their own
- [Books](/docs/books): your e-books and audiobooks
- [Photos](/docs/photos): slideshows that can play an album
- [Settings](/docs/settings): **Rescan music library**, for admins

## Nerd Notes

Checked against quark v0.74.0. The queue, lyrics lookup and music apps were read from its source, not tried on a phone
or with a real music app. All routes are under `/api/v1` and take the usual bearer token.

| Route                | What it does                                                                         |
| -------------------- | ------------------------------------------------------------------------------------ |
| `GET /music/tracks`  | A sorted page of tracks. Filters: `albumKey`, `artist`, `genre`. `sort`, `order`     |
| `GET /music/albums`  | A page of albums by album artist and title. Filter: `artist`                         |
| `GET /music/artists` | A page of album artists by name                                                      |
| `GET /music/genres`  | Every genre, with its track count                                                    |
| `GET /music/search`  | `q` matched against title, artist, album artist, album, and genre, best ranked first |
| `GET /music/status`  | `trackCount`, `lastScanAt`, and `scanJobId` while a scan is pending or running       |
| `POST /music/rescan` | Admin only. Queues a full scan and answers 202 with a `music_rescan` job             |
| `GET /music/history` | The caller's played tracks. `sort=recent` or `sort=most`                             |
| `POST /music/plays`  | Records a play for the caller                                                        |
| `GET /music/lyrics`  | A track's lyrics                                                                     |
| `GET /music/gain`    | A track's ReplayGain values                                                          |
| `/music/tags`        | `GET` reads a track's tags, `PATCH` edits them on one or more tracks                 |
| `/music/playlists`   | `GET` lists the caller's playlists, `POST` makes one                                 |

- **Playlists.** Plain `.m3u8` files with relative paths, in `users/<name>/Playlists/` on the internal drive. There are
  no database rows. `GET`, `PUT`, and `DELETE /music/playlists/<name>` act on one, and
  `POST /music/playlists/<name>/tracks` adds to it. Moving a song or album folder inside Quark rewrites its path.
- **Import and export.** `POST /music/playlists/import` takes up to 4 MiB and 10,000 tracks. It matches by relative
  path, then by file name in another folder, then by title, artist and length. Stream URLs are skipped. `GET
/music/playlists/<name>/export?format=` takes `m3u8`, `m3u`, `pls`, `xspf`, and `nsp` for a smart playlist.
- **Smart playlists.** `.nsp` JSON rule files up to 64 KiB, a format shared with Navidrome, in the same `Playlists`
  folder. The Quark works out the songs with a query each time. `/music/smart-playlists` makes one, `/preview` counts
  matches, and `/<name>/snapshot` freezes one into an `.m3u8`. `PUT /music/tracks/rating` sets a rating or favorite, and
  no screen in the app calls it at v0.74.0.
- **Classical.** Read from `COMPOSER`, `WORK` or a shared `GROUPING`, `MOVEMENTNAME`, `CONDUCTOR`, `ENSEMBLE` and
  `SOLOIST` tags. `hasClassical` on `GET /music/status` shows the tabs. Recordings are joined by `MUSICBRAINZ_WORKID`
  first, then by composer and title. The routes are `/music/composers`, `/music/works` and `/music/people/<name>`.
  Search also takes `composer:`, `work:`, `conductor:`, `ensemble:`, `soloist:` and `catalog:`.
- **Music apps.** OpenSubsonic 1.16.1 at `/rest/<method>`, outside `/api/v1`. It takes a device password with the scope
  `music:subsonic`, as token and salt or as `apiKey`. A plaintext `p=`, the account's own password and a session are all
  refused. Files are sent as they are, with byte ranges and no transcoding. A caller on a public address gets 403. One
  account can have 20 device passwords.
- **Queue.** Kept in the device's app storage for the signed-in account and never sent to the Quark. Signing out clears
  it.
- **Play history.** A play counts after 30 seconds, or half the song when it is shorter than a minute.
- **Lyrics.** Read in this order: a `.lrc` beside the song, its tags, then a `.txt` beside it. A file over 256 KiB is
  passed over. Since v0.75.0, the in-player editor saves (`PUT /music/lyrics`) or trashes (`DELETE /music/lyrics`) the
  sidecar `.lrc` for callers with write access to the track's folder, without touching the audio file.
- **Online lyrics.** The setting is `music.lyricsLookup`, off by default. `POST /music/lyrics/lookup` makes the Quark
  send one `GET` to `lrclib.net/api/get` with `track_name`, `artist_name`, `album_name` and `duration`, and a
  `User-Agent` that names Quark. There is a five-second timeout, and answers are kept on the Quark. `POST
/music/lyrics/lookup/save` writes `<song>.lrc` and never replaces one.
- **Volume leveling.** Uses ReplayGain tags only. The Quark never measures loudness, and leveling only turns songs down.
- **Equalizer.** Ten bands from 31 Hz to 16 kHz, up to 12 dB either way, kept per account on the device.
- **Paging.** `offset` and `limit` on tracks, albums, and artists. `limit` is 50 when absent and at most 200. Search
  takes `limit` the same way. Track `sort` is one of `title`, `artist`, `album`, `added`, or `year`. Left out, it is
  album order: album artist, album, disc, track.
- **Access.** Every listing, count, search hit, and cover is filtered to the tracks the caller can read. An album is
  listed when the caller can read one of its tracks, and its counts, year, and cover come from those tracks alone. A
  member calling `POST /music/rescan` gets 403.
- **Search.** PostgreSQL full-text search (`066_music_search`). The `snippet` carries matched terms in `<b>…</b>`,
  so escape it before rendering it as HTML.
- **Covers.** `GET /api/v1/thumbnails/<path>` with a track's path returns its embedded picture, or a `cover.jpg` or
  `folder.jpg` beside it. A track with neither is a 404. An album's `coverSerial` and `coverPath` name the track to
  ask for.
- **Scanning.** Tags and durations are read on the Quark in Go. There is no ffmpeg, and a scan contacts no
  metadata service. The index follows file events: an upload adds a track, a delete drops it, a move does both. It also
  backfills at startup and when a drive appears, and drops a drive's rows when the drive goes. The trash, version
  stores, and in-flight uploads are skipped. An unchanged file (same size and modified time) is not opened again.
- **Rescan and Jobs.** A rescan is a `music_rescan` job, listed by `GET /api/v1/jobs?kind=music_rescan`. The
  Settings card says its progress shows in Jobs, but the app's Jobs list at v0.72.0 only shows the kinds in
  `JobKinds.all` (`lib/models/job.dart`), and `music_rescan` is not one of them.
- **Live updates.** The Quark publishes a debounced `music_library_changed` event when the library changes. The page
  fetches again on it, and on a `resync` after its socket reconnects.
- **Data.** The `music_tracks` table comes from migration `036_music_library`. Every column is derived from a file,
  so dropping the table loses nothing a rescan can't rebuild. `serial` is empty for the internal drive.
- **URLs.** Each tab has its own: `/music/songs`, `/music/albums`, `/music/artists`, `/music/genres`,
  `/music/playlists`. An album is `/music/albums/<albumKey>`, an artist `/music/artists/<name>`, and a playlist
  `/music/playlists/<name>`. A song opens at `/view/<path>` with `?from=` the Music URL, and `?serial=` for a song on
  an attached drive.
