---
title: Videos
description: Watch the films and shows in your Movies and TV folders, with posters, seasons, subtitles, and chapters
navigation:
  title: Videos
  order: 1
---

# Videos

Videos turns your **Movies** and **TV** folders into a page of posters. Each film gets a tile. Each show opens to its
seasons and episodes, in order. Quark remembers what you have watched and where you stopped.

Nothing is looked up online. Titles, years, seasons, and pictures all come from your own files and folders.

Home videos and clips don't need any of this. They play from [Files](/docs/files) and [Photos](/docs/photos) as they
always have.

## How to use it

1. In [Files](/docs/files), make a folder named **Movies** and put your films in it.
2. Make a folder named **TV**, with one folder inside it for each show.
3. Open the app menu and tap **Videos**. It sits under **Music**.
4. Pick the **Movies** tab or the **TV** tab, and tap a tile. A film plays. A show opens its list of episodes.
5. Close the player with its back button. You land back in Videos.

## Naming your files

Quark reads the names, so tidy names make a tidy page.

- **The folder's name is what counts.** **Movies** or **Films** hold films. **TV**, **TV Shows**, **TV Series**,
  **Shows**, or **Television** hold shows. The folder can sit at the top of Files or up to two folders down.
- **Films.** `Heist (2019).mkv` shows as **Heist**, with **2019** under it. The year can also be in the film's own
  folder, like `Heist (2019)`.
- **Shows.** Put season folders inside the show's folder, like `Harbor`, then `Season 1`. Names such as
  `Harbor S01E02.mkv`, `1x02`, or `02 - The Storm.mkv` all work. A **Specials** folder is listed last.
- **Pictures.** A `poster.jpg` or `folder.jpg` in a film's or show's own folder becomes its picture. A film without
  one shows a frame from the video.
- **Left out.** Folders such as **Extras**, **Trailers**, and **Featurettes**, and files named `sample`.

## Continue watching and watched marks

- A **Continue watching** row sits at the top of both tabs, and at the top of Files, once you are part way through a
  video. Tap a card to carry on where you stopped.
- A tile shows a bar for how far in you are, and a check once you have watched it. A season says how many of its
  episodes you have watched, like **1 of 2 watched**.
- A video you stop near the end counts as watched. To change it yourself, open the video and use **More options**, then
  **Mark as watched** or **Mark as unwatched**.
- This is yours alone. Other people on your Quark have their own marks and their own row.

Moving or renaming a video starts it over.

## The next episode

In the last ten seconds of an episode, a card says **Up next** and counts down. **Play now** skips ahead, and
**Cancel** lets the video end where it is. After the last episode of a season, the next season starts. It never moves
on into **Specials**.

## Subtitles

Tap **Subtitles** in the player's controls to pick a language, or **Off**. The same panel sets the size, color, and
background of the words. Your choice follows your account to every device and to the next video.

Quark finds subtitles in two places:

- **A file beside the video**, with the same name: `Movie.srt` or `Movie.en.srt` for `Movie.mp4`. SRT, VTT, ASS, and
  SSA files work.
- **Inside the video**, in MKV, WebM, and MP4 files. These are marked **In video**. Subtitles stored as pictures, as
  on many Blu-ray and DVD copies, are listed but can't be shown.

## Chapters

A video with chapters has small marks on its seek bar and a **Chapters** button. Tap a chapter to jump to it. Quark
reads the chapters saved inside MP4, MKV, and WebM files, or a chapter file you put beside the video. If a video has
both, the file beside it wins. A video with no chapters has no button.

## Who sees what

You see only the films and episodes you are allowed to open. **Videos** is in the menu for anyone who has the Files or
Photos app.

## If something goes wrong

- **"No films yet" or "No shows yet."** Quark found no folder with one of the names above. Rename your folder, or make
  one, and refresh the page.
- **A film has the wrong title or year.** Rename the file, or its folder, like `Title (2019)`.
- **Episodes are out of order.** Episodes with no number come after the numbered ones. Add the number to the name.
- **There is no Subtitles choice for my file.** Its name has to match the video's name. `Movie 2.srt` doesn't belong to
  `Movie.mp4`.
- **A video won't play.** Your browser or phone may not know the format. See
  [File types](/docs/files/file-types#video-and-audio).

## Related

- [File types](/docs/files/file-types#video-and-audio): the player, trimming, converting, and saving a frame
- [Files](/docs/files): uploading your videos and making folders
- [Photos](/docs/photos): the videos from your phone and camera
- [Music](/docs/music): your songs, albums, and playlists

## Nerd Notes

Checked against quark v0.72.0, by reading its source and user journeys. All routes are under `/api/v0`.

| Route                          | What it does                                                             |
| ------------------------------ | ------------------------------------------------------------------------ |
| `GET /playback/theater`        | The films and shows in the libraries the caller can read, on every drive |
| `GET /playback/in-progress`    | Started, unfinished items. `kind=video` (the default) or `kind=audio`    |
| `GET /playback/next`           | The episode after a video in its show                                    |
| `GET /playback/chapters`       | A video's or audio file's chapters                                       |
| `GET /playback/subtitles`      | The subtitle files beside a video and the tracks inside it               |
| `GET /playback/subtitles/file` | One track, streamed as WebVTT. `track` picks a track inside the video    |
| `GET` and `PUT /playback`      | The caller's position in a file                                          |
| `PUT /playback/watched`        | Marks a video watched or unwatched                                       |

- **Libraries.** A folder counts by name alone, ignoring case and separators. Nothing about it is stored. The season
  comes from the file name (`S01E03`, `1x03`), else a `Season N`, `S01`, or `Specials` folder, else 1. Two files with
  one title and year are one film.
- **Posters.** `.jpg`, `.jpeg`, and `.png` are read. Without one, the app renders a frame and uploads it as the
  video's thumbnail. The Quark decodes no video.
- **Chapter files.** `<name>.chapters.xml` (Matroska), `.chapters.txt` (OGM), or `.chapters.vtt`, in that order of
  preference. A file over 1 MiB or with over 1000 chapters gives none.
- **Subtitles.** The language comes from the file name (`en`, `eng`, `english`, `pt-BR`). Styling and positions are
  dropped. A subtitle file over 8 MiB is refused. The choice is stored as `subtitles` in `/settings/me`.
- **Next episode.** A video under a minute long never counts down.
- **URLs.** `/videos/movies`, `/videos/tv`, and `/videos/show?path=<folder>`.
