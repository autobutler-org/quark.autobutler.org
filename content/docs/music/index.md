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

Nothing is looked up online. Quark only reads what is in the files, on the Quark itself. A song with no details saved
inside it is listed by its file name.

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

Five tabs sit across the top of Music.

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

- **Queue**, in the player's top bar, shows what is coming up. To add to it, open a song's three-dot menu and tap
  **Play next** or **Add to queue**. **Clear queue** takes out the songs you added by hand.
- **The bar at the bottom** stays on every page, with pause, next, and stop. Tap the song's title to open the full
  player. After you close and reopen the app, the bar is still there, paused on the same song. **Stop** puts it away.
- **Lock screen and media keys.** In the phone apps, music keeps playing with the screen off, with controls on the lock
  screen. The media keys on a keyboard work too.
- **Lyrics** shows the words when the song has them saved inside it, or in a file of the same name beside it. Timed
  lyrics follow the song, and tapping a line jumps to it.
- **No gaps.** In the iPhone, Android, and Linux apps, songs that run into each other on an album play without a gap. In
  a web browser there is still a short one.

Two settings shape the sound. Both are in **Settings → Apps and notifications**, and both apply to the device you are on.

- **Music volume leveling** keeps one song from being much louder than the next. It works for songs that have loudness
  values saved inside them by a tagging app. It starts **Off**.
- **Equalizer** turns the bass, middle, and treble up or down, with ready-made choices such as **More bass** and
  **Clearer voices**.

## Playlists

1. Open the **Playlists** tab and tap **New playlist**. Give it a name and tap **Create**.
2. Find a song or an album, open its three-dot menu, and tap **Add to playlist**.
3. Open the playlist to play it, drag songs into a new order, or take one out.

**Rename** and **Delete** are on the playlist too. Deleting a playlist never deletes the songs in it. If a song's file
is deleted, it stays in the list marked **Missing file** until you remove it.

Your playlists are yours alone. Other people on your Quark don't see them.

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
- **Lyrics says there are none.** Quark never looks lyrics up online. Put a `.lrc` or `.txt` file with the song's name
  beside it, such as `Song.lrc` beside `Song.mp3`.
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

Checked against quark v0.72.0. All routes are under `/api/v0` and take the usual bearer token.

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
- **Queue.** Kept in the device's app storage for the signed-in account and never sent to the Quark. Signing out clears
  it.
- **Play history.** A play counts after 30 seconds, or half the song when it is shorter than a minute.
- **Lyrics.** Read in this order: a `.lrc` beside the song, its tags, then a `.txt` beside it. A file over 256 KiB is
  passed over.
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
- **Covers.** `GET /api/v0/thumbnails/<path>` with a track's path returns its embedded picture, or a `cover.jpg` or
  `folder.jpg` beside it. A track with neither is a 404. An album's `coverSerial` and `coverPath` name the track to
  ask for.
- **Scanning.** Tags and durations are read on the Quark in Go. There is no ffmpeg, and no metadata service is
  contacted. The index follows file events: an upload adds a track, a delete drops it, a move does both. It also
  backfills at startup and when a drive appears, and drops a drive's rows when the drive goes. The trash, version
  stores, and in-flight uploads are skipped. An unchanged file (same size and modified time) is not opened again.
- **Rescan and Jobs.** A rescan is a `music_rescan` job, listed by `GET /api/v0/jobs?kind=music_rescan`. The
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
