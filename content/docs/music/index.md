---
title: Music
description: Browse and play the songs among your files, by song, album, artist, or genre
navigation:
  title: Music
  order: 1
---

# Music

Music gathers the songs already on your Quark into one library. You don't move anything. Quark looks through the
audio files on your drives, reads the title, artist, album, and genre saved inside each one, and lists them for you.

Nothing is looked up online. Quark only reads what is in the files, on the Quark itself. A song with no details saved
inside it is listed by its file name.

## How to use it

1. Open the app menu and tap **Music**. It sits beside **Photos**.
2. You land on **Songs**. Each song shows its cover, title, artist, album, and length.
3. Tap a song to play it. It opens in the audio player.
4. Tap the player's back button when you are done. You land back in Music, where you were.

To add music, put audio files anywhere in [Files](/docs/files). Music picks them up on its own, usually within
moments, and drops a song when its file is deleted. You don't need to refresh.

![The Music page on Songs. A search box sits at the top, with the
Songs, Albums, Artists and Genres tabs under it, and each song is
listed with its cover, title, artist, album and length.](/assets/docs/music-overview.webp){width="1600" height="1013"}

## Songs, Albums, Artists, Genres

Four tabs sit across the top of Music.

- **Songs** lists every song, in album order.
- **Albums** shows a card for each album: its cover, title, artist, year, and how many songs it holds. Tap an album
  to see its songs in track order. The back arrow returns to **Albums**.
- **Artists** lists each artist with how many albums and songs they have. Tap an artist to see their **Albums**, or
  switch to **Songs** for everything by them.
- **Genres** lists each genre with how many songs carry it. Tap a genre to see only those songs, under a **Genre:**
  chip. Tap the chip's clear button to see every song again.

An album's artist is the "album artist" saved in the file. When a file has none, Quark uses the song's own artist.

Covers come from the picture saved inside the song, or from a `cover.jpg` or `folder.jpg` picture in the same folder.
A song with neither shows a plain disc.

## Searching

Type into the **Search music…** box above the tabs. Quark matches the word against titles, artists, albums, and
genres, and lists the best matches first. Under each result is the detail that matched. Tap a result to play it.
Clear the box to get the tabs back.

Nothing found shows **No matches**.

## Which files count

Music lists these kinds of audio file: MP3, FLAC, OGG, Opus, M4A, AAC, WAV, and WMA.

Whether a song plays depends on the phone or browser you are using, because that is what plays it. Quark doesn't
convert audio. If a song won't play, the player says "Unable to play this audio file. The format may not be supported
by this browser." See [File types](/docs/files/file-types#video-and-audio).

## Who sees what

Each person sees only the songs they are allowed to open. A song in someone else's private folder stays out of your
Music, and out of your search. Songs in a shared folder show for everyone the folder is shared with.

## What Music doesn't do yet

- No playlists.
- No play queue, shuffle, or gapless playback. One song plays at a time.
- No editing a song's title, artist, or cover from Quark.

A photo slideshow in [Photos](/docs/photos) can play one of your albums behind the pictures.

## If something goes wrong

- **"No music yet."** Quark has found no audio files you can open. Add some in [Files](/docs/files). If you are an
  admin, the page also has a **Scan music** button that looks through every drive again.
- **"Scanning your music."** Quark is looking through your drives. The songs appear on their own when it finishes.
- **A song is missing.** Check that its file is one of the kinds listed above, and that you can open its folder in
  Files. An admin can run the scan again with **Rescan music library**, in **Settings → Updates** under
  **Maintenance**. See [Settings](/docs/settings).
- **A song is under the wrong album or artist.** Quark shows what is saved inside the file. Fix the details with a
  music tagging app on your computer, then upload the file again.
- **Search says "Your Quark doesn't support that yet."** Music search isn't available on a Quark that was set up to
  use a PostgreSQL database. Browsing by song, album, artist, and genre still works.

## Related

- [Files](/docs/files): where your audio files live, and how to upload them
- [File types](/docs/files/file-types): the audio player, and which files open in Quark
- [Photos](/docs/photos): slideshows that can play an album
- [Settings](/docs/settings): **Rescan music library**, for admins

## Nerd Notes

Checked against quark v0.69.0. All routes are under `/api/v0` and take the usual bearer token.

| Route                | What it does                                                                         |
| -------------------- | ------------------------------------------------------------------------------------ |
| `GET /music/tracks`  | A sorted page of tracks. Filters: `albumKey`, `artist`, `genre`. `sort`, `order`     |
| `GET /music/albums`  | A page of albums by album artist and title. Filter: `artist`                         |
| `GET /music/artists` | A page of album artists by name                                                      |
| `GET /music/genres`  | Every genre, with its track count                                                    |
| `GET /music/search`  | `q` matched against title, artist, album artist, album, and genre, best ranked first |
| `GET /music/status`  | `trackCount`, `lastScanAt`, and `scanJobId` while a scan is pending or running       |
| `POST /music/rescan` | Admin only. Queues a full scan and answers 202 with a `music_rescan` job             |

- **Paging.** `offset` and `limit` on tracks, albums, and artists. `limit` is 50 when absent and at most 200. Search
  takes `limit` the same way. Track `sort` is one of `title`, `artist`, `album`, `added`, or `year`. Left out, it is
  album order: album artist, album, disc, track.
- **Access.** Every listing, count, search hit, and cover is filtered to the tracks the caller can read. An album is
  listed when the caller can read one of its tracks, and its counts, year, and cover come from those tracks alone. A
  member calling `POST /music/rescan` gets 403.
- **Search.** SQLite FTS5. The `snippet` carries matched terms in `<b>…</b>`, so escape it before rendering it as
  HTML. On PostgreSQL the route answers 501, which the app shows as "Your Quark doesn't support that yet."
- **Covers.** `GET /api/v0/thumbnails/<path>` with a track's path returns its embedded picture, or a `cover.jpg` or
  `folder.jpg` beside it. A track with neither is a 404. An album's `coverSerial` and `coverPath` name the track to
  ask for.
- **Scanning.** Tags and durations are read on the Quark in Go. There is no ffmpeg, and no metadata service is
  contacted. The index follows file events: an upload adds a track, a delete drops it, a move does both. It also
  backfills at startup and when a drive appears, and drops a drive's rows when the drive goes. The trash, version
  stores, and in-flight uploads are skipped. An unchanged file (same size and modified time) is not opened again.
- **Rescan and Jobs.** A rescan is a `music_rescan` job, listed by `GET /api/v0/jobs?kind=music_rescan`. The
  Settings card says its progress shows in Jobs, but the app's Jobs list at v0.69.0 only shows the kinds in
  `JobKinds.all` (`lib/models/job.dart`), and `music_rescan` is not one of them.
- **Live updates.** The Quark publishes a debounced `music_library_changed` event when the library changes. The page
  fetches again on it, and on a `resync` after its socket reconnects.
- **Data.** The `music_tracks` table comes from migration `036_music_library`. Every column is derived from a file,
  so dropping the table loses nothing a rescan can't rebuild. `serial` is empty for the internal drive.
- **URLs.** Each tab has its own: `/music/songs`, `/music/albums`, `/music/artists`, `/music/genres`. An album is
  `/music/albums/<albumKey>` and an artist `/music/artists/<name>`. A song opens at `/view/<path>` with `?from=` the
  Music URL, and `?serial=` for a song on an attached drive.
