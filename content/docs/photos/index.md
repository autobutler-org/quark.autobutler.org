---
title: Photos
description: Browse the pictures and videos on your Quark, upload the ones you pick, and play them as a slideshow
navigation:
  title: Photos
  order: 1
---

# Photos

Photos gathers the pictures and videos your account can open, from every drive, into one library. There is no
special photo folder. A picture or video you upload in Files, or unpack from a Google Takeout zip, shows up here too.

An iPhone Live Photo, and an Android motion photo, keeps its short clip with the still. That clip is not listed as its
own video. Open the photo and it can play once over the still. See
[Live photos and motion photos](#live-photos-and-motion-photos).

You use Photos at home in a web browser, and in the iPhone and Android apps. Away from home, those phone apps reach
your library once an admin turns on remote access in **Settings → Network**. A web browser still works only on your
home WiFi. A big upload goes fastest at home.

Migrating from Google? See the [Google Takeout guide](/docs/files/google-takeout).

## How to use it

1. Open **Photos** from the app menu.
2. Scroll the grid. Months are the headings when you sort by date.
3. Tap **Search** and type part of a file name.
4. Tap a photo to open it. In the viewer you can move to the next photo in this view. Tap a video and it plays in
   the video player.
5. Tap **Upload** and pick the pictures or videos you want. Quark does not copy this phone's photo library unless you
   turn on **Phone backup**, and that switch is off until you do.

## Browsing

- Photos sit under month headers such as **March 2025**. The header of the month in view stays pinned while you
  scroll, and a label naming the month floats at the edge of the grid. A photo with no date sits under
  **Unknown date**.
- The sort button in the top bar picks **Taken**, **Added**, or **Name**, each in both directions. **Taken** uses the
  capture date stored in the photo, and falls back to the date added when there is none. Under a name sort there are
  no month headers. Quark remembers your choice.
- The column slider, with **Larger photos** and **Smaller photos** at its ends, changes the grid size.
- **Search** finds every picture or video whose file name contains what you typed. Capitals don't matter. It does not
  stop after a few hundred matches.
- In the phone app, the **Showing** list picks **All**, **Quark** (photos on your Quark), **Mobile** (the phone's own
  library), or **Favorites**.

Pictures that belong to a slideshow are not in this library. Importing a PowerPoint puts them in a folder next to the
slideshow, with `_media` in the folder name. They stay in Files and in the slideshow. They stay out of this library,
its search, and Duplicates even after you move or rename the slideshow.

On a computer, drag the edge between the album sidebar and the grid to make the sidebar wider or narrower. Tap
**Hide sidebar** to make room for more photos, and **Show sidebar** to bring it back. Quark remembers both on that
device. The details panel in the photo viewer resizes the same way.

## Adding photos

1. Open Quark and sign in.
2. Go to **Photos**.
3. Tap **Upload** and pick the pictures or videos you want. The picker includes both. In a browser you can also drag
   pictures, or a folder of them, onto the page.

Upload is something you do, one pick at a time. The only copy of a phone's whole photo library is
[Phone backup](#phone-backup), and it is opt-in: off until you turn it on.

- Photos go to your Quark's default drive, the one an admin set as **Default Storage**. They land in the top level of
  that drive. With more than one drive, the **▾** beside **Upload** (or a long press on a phone) lets you pick another
  drive first. Quark asks on its own only when there is no default drive to use.
- A file dropped onto the page is uploaded only when it is a picture. A video dropped that way is left out, and Quark
  tells you how many files were skipped. Use **Upload** to add a video.
- If a photo has the same name as one already there, Quark keeps both.
- With one of your albums open, the photos you upload join that album too.

On an iPhone or iPad, uploading from **Files** can also offer **Photos** as a source, so you do not have to export
into Files first.

## Albums and favorites

Albums and favorites belong to your account. Nobody else sees them, admins included. You can't share an album. Share
the folder that holds the photos instead, from [Files](/docs/files).

- **New album** in the sidebar makes an album. An album's menu has **Rename**, **New sub-album**, **Export…**,
  **Keep on this phone**, and **Delete**. Deleting an album keeps the photos. On the web, and in Demo mode, the menu
  has no **Keep on this phone**.
- An album name must be unique among the albums next to it, ignoring capitals, and can't contain a slash.
- Open an album and tap **Add photos** to pick photos for it. You can also **Select** photos and use **Add to album**.
  A photo's menu inside an album has **Remove from album**.
- The sort button beside **New album** orders your albums **A–Z**, **Z–A**, **Newest**, or **Oldest**. Favorites and
  the inbox stay on top.

**Favorites** is an album Quark makes for you. **Favorite** on a photo's menu puts it there. **Unfavorite** takes it
out. You can't rename Favorites or put another album inside it. Favorites has no album menu, so it cannot be kept
offline the way an album you made can.

## Phone backup

**Phone backup is opt-in. It is off until you turn it on.**

On the iPhone and Android apps, **Settings → General** has a **Phone backup** section. It says: "Every photo and video
on this phone is copied to your Quark while the app is open. Nothing is ever deleted from this phone or your Quark."

The switch is **Back up this phone**. While that switch is off, Quark does not copy the photos or videos on this
phone. A computer and a web browser do not show this section, and they do not copy a phone's photo library.

Turning the switch on asks this phone to let Quark read its photo library, and asks which drive to use when there is
no default. If you refuse, or you dismiss that question, the switch stays off.

**Wi-Fi only** is on when you first turn backup on. A run waits for Wi-Fi instead of using mobile data. It runs while
the app is open, and again when you bring the app back. It does not run while the app is closed.

The copies land in your files, in a **Phone backup** folder, then this phone's name, then the year and month the photo
was taken. **Phone name** is that folder's name. You can change it. **Storage device** is the drive they go to.

If this phone lets Quark see only some photos, only those are copied. The section says so, and **Change which
photos** opens the phone's chooser. A photo that is only in iCloud, and not on the phone, waits until it is on the
phone.

While backup is on, Photos can show a line such as **Backing up 120 of 3,400**, **Backed up just now**, or **Phone
backup is waiting for Wi-Fi**.

## Keep an album on this phone

On the iPhone, Android, and desktop apps, an album you made can stay on that device so you can look at it with no
connection.

1. Open the album's menu and tap **Keep on this phone**.
2. The dialog is **Keep "…" on this phone**. It says the photos download in the background and stay in this app, so
   the album opens with no connection.
3. **Previews** is the choice to start with. **Full originals** keeps the full files too. The line under the choice
   guesses the space.
4. **Also download over mobile data** is off until you turn it on. Otherwise the download waits for Wi-Fi.
5. Tap **Keep**.

Quark says it is downloading, and that Settings shows how it is going. **Settings → General → Albums kept on this
phone** lists each album, whether it is previews or full originals, how much space it uses, and a status such as
**Ready offline** or **Waiting for Wi-Fi**. **Remove** there, or **Stop keeping on this phone** on the album's menu,
deletes that copy from the device. The album on your Quark stays.

The web app has no **Keep on this phone**. A download that was cut off tries again while the app is open.

## A photo's menu and the viewer

A photo's menu has **Add to album**, **Favorite** (or **Unfavorite**), **Download**, **Share…**, **Copy**,
**Duplicate**, and **Delete**. **Delete** asks first, then moves the photo to the Trash.

Tap a photo to open it full size. In the viewer you can rotate it 90° clockwise (or press **R**), and the rotation is
saved on your Quark. The info panel shows the date and time, the location and camera when the photo has them, file
details, and the albums the photo is in.

On a phone the photo fills the screen. A row under it has **Share**, **Favorite** (or **Unfavorite**), **Info**, and
**Delete**. **Info** opens a sheet with those same details. On a computer the details stay in the side panel.

A video in the grid carries a play mark and its length, when Quark could read the length. Tap it and it plays in the
video player. Swiping through the viewer onto a video shows a play button for the same player. A video's menu leaves
out **Copy** and **Duplicate**. Rotate and the info sheet are for photos.

## Live photos and motion photos

A Live Photo is a still plus a short clip beside it. A motion photo, including one from an Android phone, keeps that
clip inside the same file. Either one shows a **LIVE** badge in the viewer, with **Play clip** and **Mute** at the
lower left.

- Press and hold the photo to play the clip while your finger is down. On a computer, resting the pointer on the
  **LIVE** badge does the same.
- **Play clip** plays the clip once, with sound, then returns to the still. It does not loop. **Stop clip** ends it
  early. **Mute** turns the sound off, and **Unmute** turns it back on.
- When you step onto the photo, a short muted bit may play once. If this device is set to reduce motion, that bit is
  skipped.
- **Export clip…**, in the photo's more menu, copies the clip into a folder you pick on the same drive. The photo and
  its clip stay as they are. Quark says **Clip saved as** and the file's name.

If this device cannot play the clip, the badge says so. The still is still there. A browser that cannot decode the
clip says "This browser can't play the motion part of this Live Photo." A motion photo whose moving part is missing
or damaged says that only the still can be shown.

**Download** on a phone saves a JPEG, PNG, GIF, WebP, HEIC, TIFF, BMP, or DNG into Apple Photos or the gallery. Quark
says **Downloaded** and the file's name. If you decline permission, it saves the file another way and tells you why.
The details are on [Files](/docs/files#downloading).

HEIC photos open in the viewer from a preview the app makes and stores on your Quark. If there is no preview yet, the
app makes one first. Raw camera files open too: your Quark converts them for display, including Pentax, Hasselblad,
Leica, and the other names in [File types](/docs/files/file-types#photos-and-pictures). The original stays as it was.
JPEG XL (`.jxl`) is in the library as well. Quark does not decode it yet, so a tile may say there is no preview, and
the picture shows only on a device that can read that file.

A picture you open from Files, rather than from this library, steps through that folder by name. See
[A photo opened from Files](/docs/files#a-photo-opened-from-files).

## Duplicates

On All photos, tap **Duplicates**. Quark groups copies as **Identical copies** (the same file) or **Similar photos**
(alike, but maybe edited or resized).

1. Tap a copy to switch it between **Keep** and **Delete**. A group always keeps at least one copy.
2. If the same picture is saved in more than one format, such as HEIC and JPG, **Keep: Any** lets you pick the format
   to keep.
3. Tap **Delete N photos** and confirm. The marked copies move to the Trash. Nothing is deleted for good.

A copy added outside Quark shows up once its thumbnail loads, or after your Quark restarts.

A HEIC photo can be found as a **Similar photo** only once the iPhone or Android app, or Safari, has made its preview.
Your Quark can't read HEIC itself.

### While Quark is still reading photos

An admin sees a status panel at the top of Duplicates. Everyone else sees nothing there.

The panel is how you tell "no duplicates yet" from "Quark has not finished looking."

- **Still indexing, so results may be incomplete.** A pass is running. It also shows how many photos have been checked
  for duplicates, and how many dates have been read.
- **Indexing paused, so results may be incomplete.** An admin tapped **Pause indexing**. **Resume indexing** continues
  the pass.
- **Not every photo is indexed, so results may be incomplete.** The last pass did not cover the library.
- **All N photos indexed.** The pass finished. The panel names when it last finished.

If some files could not be read, the panel has a button such as **3 photos couldn't be read**. Open it for each file
and a short reason, such as "Can't be read as a photo" or "Too large to check."

## Backup check

**Backup** on Photos opens **Photo backup**. On a phone that button is **Backup check**, inside **Tools**. The page
asks which devices' photos are safely on the Quark. It does not start a copy, and it does not upload anything.

A device shows up here after it uploads photos from Photos, with **Upload** or by dropping them on the page. A copy
made only by [Phone backup](#phone-backup) is not what this page counts.

Each device is named by kind, such as **iPhone or iPad** or **Android phone or tablet**, with **(this device)** on
the one you are using. Two of the same kind are told apart by their dates. The card leads with one sentence:

- **Nothing new on this device since the last copy.** Older photos you chose not to upload are not counted.
- **This device has newer photos that are not yet on the Quark**, or **This device's photos are not yet on the
  Quark** when nothing from it has been copied. Upload them from Photos to keep them at home.
- **Can't check this device's photo library.** The Quark can only see what was copied to it. A computer, a browser,
  and a phone that has not allowed the whole library cannot say what else they hold, so the card does not guess.
- A warning when nothing has been copied from the device, or nothing has been copied in the last 30 days. Photos
  taken since then are only on the device.

Under the sentence, the card says when photos were last copied, how many from that device are on the Quark, and,
when the device could say, how many it holds itself.

**Remove from this list** asks first. The photos it copied stay on the Quark. If that device uploads again, it comes
back, counting from then. Pull down to check again. With nothing listed yet, the page says **No device has copied
photos yet**.

## A slideshow in the app

Photos can play what you are looking at, full screen, inside the app. That is separate from the spare-screen page
below.

1. Open the album, the search, or the selection you want. With nothing selected, the slideshow is the grid. With
   photos selected, it is those photos.
2. Tap **Slideshow**. On a wide window it sits in the bar. On a phone it is in **Tools**. A photo's more menu has
   **Slideshow** too, and starts at the photo you are on.
3. Each photo stays for 5 seconds, then the next, and after the last it starts over. Videos are left out. The screen
   stays on.

Tap the picture for the controls. They hide again after a few seconds.

- **Previous**, **Pause** or **Play**, and **Next**.
- The seconds chip steps through 3, 5, 10, and 15.
- **Shuffle** is off until you turn it on.
- **Music** appears when this account has albums in [Music](/docs/music). Pick an album, or **No music**.
- **Exit slideshow** closes it. Esc does the same. The arrow keys step, and Space pauses.

The pictures are screen-sized previews, so a phone does not have to open every original.

## On a spare screen

A photo frame, a tablet, or any spare screen with a web browser can play one of your albums as a slideshow. The page
is small, so a modest screen can run it. Use a browser the screen already has. You do not change the screen's own
software.

This page is for your home WiFi. Remote access reaches Quark from the phone apps, not from a browser, so a frame in
another house will not open it.

1. On the spare screen, open your Quark in its browser, the same way you do at home.
2. At the end of the address, add `/frame`.
3. Sign in with your username and password. On a small screen, signing in can take about ten seconds. The page says
   so while it works.
4. Choose an album. The list is yours alone, and **Favorites** is one of the choices. Each row shows how many photos
   it holds.
5. The screen shows each photo whole, never cropped, from a screen-sized preview when your Quark has one. It shuffles
   them, and moves on about every 15 seconds.

Tap the picture to open a menu: **Albums**, **Full screen**, **Sign out**, and **Close**. The menu closes itself
after a few seconds.

The next time you open the page, it starts the album you last picked, as long as you are still signed in. Sign-in
lasts the way it does in the rest of Quark. It ends after 30 days without use, and after 90 days no matter what. The
page remembers your username and the album. It does not save your password.

Sign in as the person whose albums should be on that screen. Anyone who can reach the screen sees that account's
albums. Tap **Sign out** when you are done if other people use the screen.

JPEG, PNG, GIF, WebP, BMP, and AVIF are shown. A GIF is the file itself, so it can still move. The raw formats
`.dng`, `.cr2`, `.cr3`, `.nef`, `.arw`, `.orf`, `.rw2`, and `.raf` are shown as ordinary JPEG pictures. A HEIC photo
is shown from its stored preview, and one with no preview yet is skipped. JPEG XL, other raw names, and videos in the
album are skipped. If an album has nothing it can show, the page says so.

If the screen can't reach your Quark, it keeps the picture it has, says so, and tries again. If the sign-in has
ended, it goes back to the sign-in form.

If the screen is set to reduce motion, photos change without a fade. The page uses Quark's dark look.

## Limits

- Your Quark won't decode an image over 64 megapixels, such as a stitched panorama. That photo has no thumbnail.
  The original still downloads as it is. Most large TIFF files are the exception: Quark reads them from a smaller
  copy.
- Search matches file names. It does not look at what is in the picture.

## If something goes wrong

A tile with no picture is not always a missing photo. The badge says which:

- **No preview.** Quark has no thumbnail left to show. The file may have moved or been deleted.
- **Couldn't read this file.** The file looks damaged, or it is not the kind of file its name claims.
- **No preview on this device.** This phone or browser can't picture that format. A video in this state may still
  play, or play on another device.
- **Couldn't load preview.** Quark was busy or refused the thumbnail. The file may be fine. Try again later.

Other snags:

- **The library looks empty.** There are no pictures or videos you can open. Upload one, or check Files.
- **A picture from a slideshow is missing.** It lives in the folder next to the slideshow. Photos leaves that folder
  out on purpose.
- **Duplicates look unfinished.** If you are an admin, read the panel at the top. A pass may still be running. Pause
  it with **Pause indexing** if the Quark is busy with something else, then **Resume indexing**.
- **The frame page asks me to sign in again.** The session ended, or this account has never signed in from the Quark
  app. Sign in once in the app, then try the frame page again.
- **The frame page is blank away from home.** It needs your home WiFi. The phone apps are what remote access is for.
  See [Remote Access](/docs/settings/remote-access).

## Tips

- A big first upload can take a while on WiFi. That's normal.
- Keep Quark powered on and the drive attached while large uploads finish.
- Irreplaceable photos still deserve a second copy. See the [Security guide](/docs/help/security-guide)'s 3-2-1 note.

## Related

- [Files](/docs/files): uploading, downloading, and opening one photo from a folder
- [File types](/docs/files/file-types): which picture formats open, and which only download
- [Google Takeout](/docs/files/google-takeout): moving a Google Photos export onto Quark
- [Trash](/docs/trash): photos you deleted, including copies cleared with Duplicates
- [Remote Access](/docs/settings/remote-access): the phone apps away from home
- [Settings](/docs/settings): Phone backup, and albums kept on this phone
- [Music](/docs/music): songs a slideshow can play behind the photos
- [Getting Started](/docs/start/getting-started): the first hour with Quark

## Nerd Notes

Checked against quark v0.66.0 (`eb35150`) for phone backup, the backup check, keeping an album offline, live and
motion photos, the in-app slideshow, frame previews, and the RAW and JPEG XL list. The rest of this page was checked
against v0.65.0 (`43eecd35`). The feature-flag registry is empty at v0.66.0, so none of this is behind a beta switch.

**Library.** `GET /api/v0/photos` lists one page. The app always sends `includeVideos=true` (quark #4341 and #4267,
issue #3428), so videos are listed beside pictures. A video carries `isVideo` and, when its headers parse,
`durationMs`, drawn as the length on the tile. A Live Photo's companion video is not listed on its own; it sets
`hasLiveVideo` on the photo. `q` matches the file name, case-insensitive, and `total` is the full match count. The
old file-name search stopped at 500. This listing pages, so a search of 600 names returns all of them
(`TestPhotoSearch_PagesSixHundredMatches`). Sort keys are `taken`, `added`, and `name`. Videos sort by date added
under `taken`.

**Phone viewer.** Below the desktop breakpoint the photo opens full screen and the details drawer starts closed
(#4397, #4235). `PhotoViewerActionBar` is **Share**, **Favorite**, **Info**, **Delete**. **Info** opens the drawer.
A video tile calls the video player directly. Stepping onto a video inside the photo viewer shows a play card and
does not download the file as a picture.

**Slideshow media.** `ListPhotos` in `pkg/util/photoutil/list.go` drops any image whose directory is one
`pptxutil.MediaDirsOf` names for a `.qslide`. An import of `Talk.pptx` writes `Talk.qslide` and `Talk_media/`. A
renamed `Talk_(1).qslide` still claims both `Talk_(1)_media` and `Talk_media`. Since v0.61.1 (quark #4283) an import
also marks its media as owned by the document, a move carries that mark (across drives too), and an older `_media`
folder a `.qslide` still references is adopted and marked. So the pictures stay out after the deck is moved or
renamed. Only a `_media` folder no deck ever owned is listed.

**Index status.** Admins only. `GET /api/v0/photos/index-status`, `POST /api/v0/photos/index/pause`, and
`POST /api/v0/photos/index/resume`. A non-admin gets 403, and `PhotoIndexStatusSection` renders nothing unless
`AppSettings.isAdmin`. Failure reasons shown in the list come from `Errors.photoIndexFailure`: undecodable,
missing converter, too large, unreadable, or unknown.

**Thumbnails.** `ThumbnailIssue` in `quark_thumbnail_unavailable.dart` maps to the short labels **No preview on this
device**, **Couldn't read this file**, **No preview**, and **Couldn't load preview**.

**Decode cap.** `photoutil.MaxDecodePixels` is 64,000,000, and `MaxDecodeBytes` is 256 MiB. Since quark #4199 and #4309,
a TIFF over either is read from a copy whose long side is 4096 (`LargeImageLongSide`), unless it uses JPEG
compression, separate color planes, CMYK, or floating-point samples.

**Frame.** `internal/server/frame` serves `GET /frame` and `/frame/<asset>` as a small static page, ahead of the
Flutter app. It signs in with the same `POST /api/v0/auth/login` as the app and lists `GET /api/v0/albums`, which
creates that account's Favorites album on first use. Address options, read by `frame.js`:

| Option     | Values                              | Default   |
| ---------- | ----------------------------------- | --------- |
| `album`    | Numeric album id                    | Last pick |
| `interval` | Seconds, any integer greater than 0 | 15        |
| `order`    | `shuffle`, `newest`, or `oldest`    | `shuffle` |

`newest` asks `?sort=taken&order=desc`. `oldest` asks `?sort=taken&order=asc`. Shuffle randomizes that list in the
page. Since quark #4472 a still is asked for as `/api/v0/thumbnails/<path>?size=preview` first. That tier is a JPEG,
uncropped, long edge at most 2048 (`thumbnailutil.PreviewLongEdge`). The file itself is the fallback when that
preview is missing. A GIF skips the preview, because a preview is a still. `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`,
`.bmp`, and `.avif` are shown. `.dng`, `.cr2`, `.cr3`, `.nef`, `.arw`, `.orf`, `.rw2`, and `.raf` add `format=jpeg`
on that file fallback. `.heic` and `.heif` still load `?size=lg`, and one with no stored thumbnail is skipped
(quark #3915). JPEG XL and the other camera RAW names in `storageutil.RawImageExtensions` are not in the frame
page's set, so it skips them. Video is skipped. The in-app slideshow uses the same `size=preview` bytes
(`PhotoPreviewService`, quark #4340).

The page stores `{ username, album }` in `localStorage` under `quarkFrame`. It does not store the password. The
session cookie is the app's: 30 days, sliding, capped at 90 days from creation (`sessionDuration`,
`SessionMaxLifetime` in `pkg/util/authutil/service.go`). The album list reloads about every 10 minutes. A failed
load retries about every 30 seconds. The on-screen menu hides after about 10 seconds.
`prefers-reduced-motion: reduce` drops the cross-fade. A legacy account that has not signed in from the app yet is
told to do that first.

**Phone backup.** iOS and Android only (`PhoneBackupController.runsOnPhone`). The switch defaults to off
(`PhoneBackupSettings.enabled`), and **Wi-Fi only** defaults to on. Both are stored on the phone, per Quark and
account, under `phoneBackup.settings.<accountKey>` (`PhoneBackupPrefs`). Turning the switch on calls
`setEnabled`: it asks for photo-library access, resolves a storage device, and starts a run. A denial, or a
dismissed device picker, leaves `enabled` false. `start` in `lib/main.dart` runs a backup when the app opens and
again on `AppLifecycleState.resumed`. It returns immediately when backup is off. Copies land at
`<home>/Phone backup/<phone name>/<YYYY>/<MM>` via the resumable uploader. Before an upload,
`POST /api/v0/photos/known-hashes` takes up to 1000 SHA-256 hashes and returns the ones stored for a photo this
account can already read. A hash left out means not known yet, not absent. Nothing in this path deletes a file on
the phone or on the Quark. This path does not call `PhotoBackupReporter`, so it does not add a row on the backup
check.

**Backup check.** `GET /api/v0/photos/backup-devices` lists the account's devices. Photos uploads call
`POST /api/v0/photos/backup-devices/:id/uploads` and, on a phone that has allowed the whole library,
`PUT /api/v0/photos/backup-devices/:id` with the library count and newest date (`PhotoBackupReporter`). The page
route is `/photos/backup`. `photoBackupStatus` compares a library report newer than 30 days
(`PhotoBackupConfig.staleAfter`) with `lastUploadAt`. **Up to date** is only "nothing in that report is newer than
the last copy." A computer, the web, and a limited photo permission send no library report
(`readDevicePhotoLibrary`), so the card is **Can't check** or the stale warning. `DELETE /photos/backup-devices/:id`
removes the row and leaves the files.

**Keep on this phone.** The album menu entry is absent when `kIsWeb` or Demo mode is on. The choice defaults to
previews, and **Also download over mobile data** defaults to off. Rows live in the app's preferences
(`keptAlbums`), not on the Quark. `KeptAlbumsController` resumes while the app is open (`lib/main.dart`). The
settings section title is **Albums kept on this phone**.

**Live and motion photos.** `hasLiveVideo` covers a sidecar Live Photo and a motion photo whose file holds the
clip (`#4478`, `#4479`, `#4480`). `LivePhotoController.play` runs once from the start, not looped, at full volume
unless **Mute** set it to 0. The arrival hint is a muted tail, skipped when the device asks to reduce motion.
`POST /api/v0/photos/export-clip` copies the companion clip into `destDir` on the same device and leaves the photo
alone. A motion photo the Quark cannot play sets `motionVideo.reason` (`missing`, `damaged`, or another code) and
the still stays.

**RAW and JPEG XL.** `storageutil.RawImageExtensions` is the one RAW list, and every name in it is
`FileKind.image` and `serverConvertedImageExtensions`, so the viewer asks `?format=jpeg` (quark #4474). The list is
`.raw`, `.cr2`, `.cr3`, `.nef`, `.nrw`, `.arw`, `.srf`, `.sr2`, `.orf`, `.rw2`, `.pef`, `.dng`, `.raf`, `.rwl`,
`.x3f`, `.3fr`, `.iiq`, `.erf`, `.mrw`, `.srw`, `.kdc`, `.dcr`, and `.mos`. `.jxl` is `image/jxl` and
`FileKind.image`, and it sits in `undecodedImageExtensions` with `.avif`: listed, with no Quark decoder.

**Downloads.** Same rules as Files: pictures and a short list of video extensions go to the platform photo library
on iOS and Android. See [Files](/docs/files#nerd-notes).
