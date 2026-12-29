---
title: Files
description: Upload, find, and download the files on your Quark, and get a document back after you save over it
navigation:
  title: Files
  order: 1
---

# Files

Files is the folder view of everything on your Quark. Documents, photos, videos, and the folders you make all live
here. You open a file to look at it, add files from the phone or computer you are holding, and get a Quark document
back if you save over it.

You can use Files at home in a web browser, and in the iPhone and Android apps. Away from home, those phone apps reach
your files once an admin turns on remote access in **Settings → Network and remote access**. A web browser still works
only on your home WiFi. A large upload is fastest at home.

Which kinds of file open inside Quark is covered in [File types](/docs/files/file-types).

## How to use it

1. Open **Files** from the app menu.
2. Tap a folder to go into it. Tap a file to open it.
3. To add something, use **Upload** on a wide screen, or **Create** and then **Upload files** on a phone. Files go into
   the folder you have open.
4. To keep a copy on the device you are using, open the file's menu and tap **Download**. The menu is the three-dot
   button, a right-click, or a long press on a phone.
5. To find a file by its name, tap **Search**.

![The Files page open on a home folder. The top bar has Upload, New folder
and New file buttons and a List and Grid switch. The folders Books,
Documents, Music, Photos and Projects are listed below.](/assets/docs/files-browser.webp){width="1600" height="1013"}

## Uploading

### Where the Upload button is

- **On a wide screen**, use the **Upload** chip in the Files top bar. Where there is more than one source, it opens a
  menu: **Files**, plus **Folder** and **Photos** where they apply.
- **On a phone**, tap the **Create** button, then pick from the **Add to this folder** sheet: **Upload files**, plus
  **Upload folder** and **Upload photos** where they apply.

Right after setting up a new Quark, the owner also sees a welcome card where Files opens, with its own **Upload** and
**New folder** buttons. They do the same thing. **Dismiss** puts the card away for good on that device.

### Files, folders, and photos

- **Files** opens your device's file picker. You can pick several at once.
- **Folder** uploads a whole folder, with the folders inside it. It is offered in a web browser. The iPhone and
  Android apps don't offer it.
- **Photos** shows up only on iPhone and iPad. The Files picker there can't see your Camera Roll, so this opens the
  Photos library instead. Android's picker already includes your gallery.

### Drag and drop

In a web browser on a computer, you can drag files from your desktop onto the Files list. The list highlights while you
hold them over it, and they upload when you let go. An empty folder says **No files yet**, and under that: "Upload
files using the button above, or drag and drop here."

### More than one drive

If your Quark has more than one drive switched on, **Upload** and **New folder** go to the drive an admin set as
**Default Storage**, without asking. If you've filtered Files to a single drive, they go to that drive instead.

To pick a different drive for one upload or one new folder:

- **On a wide screen**, open the **Upload** menu and choose a source under **Choose device**. Where **Upload** has no
  menu, click the **▾** beside it. **New folder** has the same **▾**.
- **On a phone**, press and hold the upload row or **New folder** in the **Create** sheet.

Either way, an **Upload to device** sheet lets you choose the drive. With only one drive there is no **▾** and no
press and hold. Files you drag in always go to the default drive.

The **Upload to device** sheet also opens on its own when Quark can't tell where to send things. A line at the top
says why:

- "The default storage device is not enabled." The default drive is plugged in but not switched on.
- "No default storage device is connected." No default drive is set, or it is unplugged.

The sheet starts on the drive you picked last time. Closing it uploads nothing. A drive that is plugged in but not
switched on is listed as unavailable, with a note to mount it. An admin does that in **Settings → Storage and
backups**.

### When the name is already taken

Quark never renames a file behind your back. If the folder already holds a file with the same name, you get a dialog
titled **That name is taken**:

- **Keep both**. The new file lands beside the old one with a number added: `soup.txt` becomes `soup_(1).txt`.
- **Replace**. The new file overwrites the old one. The file keeps the owner it already had.
- **Cancel**. Skips just that file. The rest of the upload carries on.

Uploading several files at once and more than one clashes? Tick **Do the same for the rest of this upload**, and you
answer once.

Uploads from the [Photos](/docs/photos) page never ask. Camera names like `IMG_0001.jpg` clash all the time, so those
always keep both.

A blank name, or one that is too long, is refused with a message saying so.

### Big files

Large files are sent in pieces. If your connection drops partway, Quark tries again on its own before it gives up on
that file. In a web browser, if the page reloads in the middle of a big upload, upload the same file to the same folder
again and Quark picks up where it stopped instead of starting over.

While an upload runs, the **Upload** chip shows how many files are done out of the total, such as `3/10`. Its menu then
offers **Show progress** and **Cancel upload**.

**Show progress** opens **Settings → Jobs**. It lists your uploads from every phone and computer you are signed in on,
each with how much has been sent, the speed, and the time left. You can cancel an upload there too, even one that
another of your devices started. An upload that has sent nothing for a while is marked **Stalled**. Finished uploads
stay on the list for a day. See [System](/docs/system).

If an upload of several files fails partway, the files that already arrived stay where they are. Upload the batch
again and Quark sends only the ones that are missing. It doesn't make second copies.

Keep Quark powered on until a big upload finishes. Your home network speed decides how long it takes.

### Seeing new files

New files show up on every open phone and computer without a refresh. If you upload from your laptop, they appear on
your phone too. If something you uploaded is missing, check the **Upload** chip first. Refreshing the page is the
fallback.

## Voice memos

You can record a voice memo straight into the folder you have open.

1. Open the folder you want it in.
2. On a wide screen, tap **Record** in the top bar. On a phone, tap **Create**, then **Record a voice memo**.
3. Allow the microphone if your phone or browser asks. Recording starts right away, and a clock shows the time so far.
4. Tap **Stop and save**. **Discard** throws the recording away, and so does closing the panel.

The memo is named with the date and time, like `Voice memo 2026-12-16 14-05-09.m4a`. Tap it to play it. From the player
you can rename it or trim the ends: see [Audio and recordings](/docs/files/file-types#audio-and-recordings).

Recording works in the iPhone and Android apps and in a web browser. The Linux app doesn't offer it.

If Quark says it can't hear you yet, the microphone is blocked. On a phone, open the phone's Settings, find Quark, and
turn on **Microphone**. In a browser, click the microphone or lock symbol next to the web address and choose
**Allow**. Then tap **Try again**.

## Videos

Tap a video to play it. Quark remembers where you stopped, and videos you are part way through show in a **Continue
watching** row at the top of Files. Only you see your row.

Put films in a folder named **Movies** and shows in a folder named **TV**, and they also appear on the
[Videos](/docs/videos) page, with posters and seasons.

## Unified and Per-device views

With more than one drive, Files can show them two ways. The **Unified** / **Per-device** chip in the top bar switches
between them. On a phone it is under **Grouping** in the **Views** menu.

- **Unified** shows the files on all your drives together, as one library. A folder that exists on more than one
  drive appears once.
- **Per-device** lists each drive in its own section, so you can see what is stored where. A folder on several drives
  appears under each of them.

Every file and folder carries a small colored tag that names the drive it is on. Each drive keeps its own color.
Hover over a tag, or press and hold it, to see the drive's name.

The **(i)** button beside the toggle, labeled **About these views**, explains all of this inside the app.

## Tree view

On a window at least 900 pixels wide, the view switch in the top bar has a third choice beside **List** and **Grid**:
**Tree**. If you don't see the switch, look in the **Views** menu. Phones and narrow windows don't have it.

Your folders are on the left and the file you pick opens on the right, so you can look through a folder without going
back and forth.

- Click a folder to open it in place. **Collapse all folders** closes them all again.
- Click a file to see it on the right. Quark documents, spreadsheets, and slideshows open ready to edit there.
- Drag the line between the two sides to change their widths. **Hide file tree** gives the file the whole space, and
  **Show file tree** brings the folders back.
- **Open in full page** opens the file on its own page.
- With more than one drive, each row has a colored dot for every drive it is on. The colors match the drive tags in
  the other views.

You can also use the keyboard. Press Tab until the tree is outlined, then use the up and down arrows to move. The right
arrow opens a folder and the left arrow closes it. Enter opens a file, and Shift+F10 opens its menu.

If you make the window narrower, Files goes back to a list or grid. Quark remembers your choice of view on each device.

## Tags

Tags are your own labels for files and folders, such as "taxes" or "to read". Only you see them. Other people don't,
even on a file you share with them, and neither does an admin. Tagging doesn't change the file.

**To tag something**, open its menu and choose **Tags**, then type a name under **Add a tag**. Quark suggests tags you
already have. To tag several things at once, tap **Select**, tick them, and tap **Tags** in the bar above the list.

**To find tagged things**, tap the **Tags** shortcut near **My files** and **Trash**, and choose one or more tags. You
see the files and folders that have all the tags you chose, from every folder and every drive in view.

**To rename or remove a tag**, open that same **Tags** shortcut and tap **Manage tags**. Removing a tag takes it off
everything that has it. Your files stay as they are.

Tags stay on when you rename or move a file. [Photos](/docs/photos) uses the same set of tags. You can't tag things
inside an archive.

## A photo opened from Files

A picture you open from Files can step through the other pictures in that same folder.

Once the folder's list has loaded, the viewer shows **Previous** and **Next**, and the arrow keys do the same. On a
phone, swipe left or right instead. The order is by file name, and capital letters don't matter. Folders, files that are
not pictures, and files on another drive are skipped. SVG drawings open in their own viewer and are not part of this
sequence.

If the folder can't be listed, you only see that one photo.

Albums, favorites, and the month view are on the [Photos](/docs/photos) page. This stepping is only the folder you
opened the picture from.

## Downloading

**Download** is in every file's and folder's menu.

- **A file** downloads as it is stored, with two exceptions for photos. Both are below, under
  [Photos you download](#photos-you-download).
- **A folder** downloads as a `.zip` named after the folder. Quark builds the zip while it sends it, so the download
  starts right away. Photos, videos, and archives inside it are not squeezed again, so a zip of a photo folder is about
  as big as the photos. It doesn't save space.

When a download finishes, Quark says **Downloaded** and the file's name. Canceling the save dialog says nothing.

On an iPhone or Android phone, a picture or a video is saved into Apple Photos or the gallery, next to your other
pictures. Quark asks for permission to add photos. That is all a download needs. If you decline, the file is still
saved, through the save dialog, and Quark tells you why: "Quark isn't allowed to add to your photos, so this was saved
as a file instead. You can allow it in Settings."

Some pictures and videos still use the save dialog, because the phone's photo library won't take them. Most raw camera
files, AVIF, and videos such as MKV or WebM are in that group. JPEG, PNG, GIF, WebP, HEIC, TIFF, BMP, DNG, and common
videos such as MP4 and MOV go to the library.

On a computer, or in a web browser, **Download** uses the ordinary save dialog.

If your Quark is already zipping other folders, it may turn a folder download away. Try again in a moment.

There is no download for several files at once in Files yet. **Select** in the Files top bar offers **Tags**, **Move
selected**, and **Delete selected**. To get a lot of files in one go, download the folder they are in.

### Photos you download

Quark never changes the photo it stores. What it can change is the copy that leaves.

**Where the photo was taken.** Phone photos usually record the place they were taken. By default, Quark removes that
location from the copy you download. The picture looks the same, and it keeps its date and camera details.

- This works for JPEG, PNG, and WebP photos, downloaded one at a time or inside a folder's zip.
- A motion photo from an Android phone has a short video inside it. The photo part loses its location. The video goes
  out as it was recorded, with any location the phone saved in it.
- It does not work yet for HEIC, TIFF, raw camera files, or videos. Those download with their location still inside.
  Quark tells you: "Location could not be removed from this file type." A zip that holds any of them ends with a
  short text file, `location-not-removed.txt`, that lists them.
- The switch is your own, in **Settings → Apps and notifications**, under **Photo details in downloads**: **Remove
  location from photos I download**. It is on unless you turn it off. **Also remove camera details** is off unless you
  turn it on. Both follow your account to every device.
- Your Quark still knows where the photo was taken. Only the downloaded copy loses it.

**iPhone photos (HEIC).** **Settings → Apps and notifications → Photo downloads** decides what **Download** saves for a
HEIC photo. **Original** is the default and saves the HEIC file as it is. **Most compatible (JPEG)** saves a full-size
JPEG that opens anywhere. Your phone or browser does the converting, so this choice shows in the iPhone and Android apps
and in a web browser, not in the desktop apps. A browser that can't read HEIC saves the original and says so. A folder
zip always holds the HEIC files as stored.

[Photos](/docs/photos) has more download choices for a single photo.

## Archives

### Looking inside without extracting

Click an archive and Files opens it like a folder. You can open the folders inside it, preview pictures and text, and
download single files out of it. Nothing is unpacked onto your drive. You can't rename, move, share, or delete anything
inside an archive. Work on the archive itself, or extract it first.

An archive inside an archive doesn't open this way. Extract the outer one first.

Quark reads these kinds:

- `.zip`, `.rar`, `.7z`, `.tar`
- Compressed tars: `.tar.gz` / `.tgz`, `.tar.bz2` / `.tbz2` / `.tbz`, `.tar.xz` / `.txz`, `.tar.zst` / `.tzst`
- Single compressed files: `.gz`, `.bz2`, `.xz`, `.zst`
- Comic book archives: `.cbz`, `.cb7`
- Zip files under another name: `.jar`, `.apk`, `.whl`

### Extract here

Open an archive's menu and choose **Extract here**. The entry reads **Extracting...** while it works.

- The contents land in a **new folder beside the archive**, named after it without the extension: `photos.zip` becomes
  a `photos` folder in the same place.
- If a `photos` folder is already there, Quark doesn't mix the two. The new folder gets a number: `photos_(1)`.
- A single compressed file, such as `notes.txt.gz`, comes out as one file beside it: `notes.txt`.
- Nothing shows up under the new name until the whole archive is out. If extraction fails partway, nothing is left
  behind.
- The archive stays where it was. Delete it yourself once you have what you need.

You need permission to add files to the archive's folder. You own what comes out.

### What Quark refuses

Quark won't open an archive that:

- is password-protected. Quark has nowhere to type a password
- has more than 100,000 entries
- holds a single file bigger than 10 GiB once unpacked
- would unpack to far more than any real archive needs, as a booby-trapped zip bomb does

You get a message saying which one it was. Nothing is half-extracted.

## Searching

### Files search finds names

Click **Search** in the Files top bar and type into the **Search files…** box. It finds files whose **name** contains
what you typed:

- Capitals don't matter: `tax` finds `Taxes 2025.pdf`.
- It looks across every drive, and only shows files you are allowed to open.
- It finds files, not folders.
- A result's menu has **Navigate to folder**, which opens the folder the file is in.

Quark shows at most 500 matching files. A very short search, like one or two letters, can hit that cap. Type more of
the name to narrow it down.

Nothing found shows **No matches**, with "Nothing here matches" and the words you typed. Try fewer words, or part of
the name. The line also suggests checking another device.

Files search does **not** look inside files. Searching for a word you know is in a document finds nothing unless the
word is also in the file's name.

### Searching inside documents

The **Docs**, **Sheets**, and **Slides** pages have their own search. Besides names, it finds words written inside
documents, spreadsheets, and presentations you made in Quark. Matches show under **Content matches**. On Docs, matching
spreadsheets show under **In Sheets**. On Sheets, matching documents show under **In Docs**.

What content search can't read:

- PDFs, Word and other Office files, and EPUB books. Search can't read inside them yet
- Pictures, video, and audio
- Anything past the first 512 KB of a file's text

When Quark starts, it reads the files already on your drives in the background, and new files as they are saved. A
drive you just plugged in may take a while before its contents turn up.

Photo search, which also looks at file names and does not stop at 500, is on the [Photos](/docs/photos) page.
[Music](/docs/music) has its own search over song titles, artists, albums, and genres.

## Sharing

Choose **Share…** in a file or folder's menu to let someone else open it.

- **Another account on your Quark** signs in as usual and finds it under **Shared with me**.
- **Someone with no account** can use a **share link**, which downloads the item. It stops after 7 days unless you pick
  another time, and it can have a password.
- **Publish as a website**, on folders only, shows the folder as web pages to anyone who can reach your Quark. It has no
  password and no end date.

The last two skip the sign-in, so anyone who has the link or the address can open them. They work on your home network,
not away from home. [Sharing without an account](/docs/users#sharing-without-an-account) says who can open what, what is
left out, and how to turn each one off.

## Moving several things at once

1. Tap **Select** in the Files top bar and tick the files and folders you want.
2. Tap **Move selected**.
3. Go to the folder they should land in. With more than one drive, you can also choose a **Destination device**. The
   top of a drive is a fine place to land.
4. Tap **Move**. Or tap **New folder**, name it, and confirm: Quark makes the folder there and moves everything into
   it in one go.

Each thing keeps its own name. **Cancel** moves nothing and leaves your selection as it was.

- A file that lands on a file with the same name replaces it. A folder whose name is already taken there is not
  moved.
- Some things stay put, and the message names them: anything inside an archive, and your home folder or a group's
  folder unless you are an admin.
- A folder is not moved into itself.
- If some moves fail, the rest stay moved and the message says how many failed. Selection mode ends once everything
  you picked has moved.

To move or rename one thing, use **Move/Rename** on its menu.

## Trash

Deleted files wait in [Trash](/docs/trash), for about 30 days, before they are removed for good. Open Trash from the
**Trash** shortcut beside **My files** and **Groups**. The app drawer has no Trash row.

## Version history

Quark keeps earlier copies of the documents, spreadsheets, and slideshows you make in Quark, so you can go back to one.

### What gets kept

When a Quark document (`.qdoc`), spreadsheet (`.qsheet`), or slideshow (`.qslide`) is saved over, Quark keeps a copy of
what it held before. It saves at most one of these every 10 minutes per file, and skips a copy that is identical to
the last one. Uploading or moving another file over one of these does the same, so a replace can be undone.

Other kinds of file, such as photos, PDFs, text files, and Word or Excel files, don't get these automatic copies. You
can still save a version of one yourself. See [Naming a version](#naming-a-version).

### Looking back

Open the menu of a file on the internal drive and choose **Version history**. A sheet lists versions newest first, with
when each was saved, its name or **Automatic**, its size, and who saved it: "You", another person's username, or
"System". A line above the list says how much space this file's versions use. In [Slides](/docs/slides#editing), you can
open the same sheet from the editor.

**Preview** opens a version read-only, so nothing can be saved over by accident. It works for:

- Quark documents, spreadsheets, and slideshows
- Word, OpenDocument text, and rich text files (`.docx`, `.docm`, `.odt`, `.rtf`)
- PowerPoint files (`.pptx`, `.pptm`, `.ppsx`) and Excel workbooks (`.xlsx`, `.xlsm`)
- PDFs, videos, most pictures, and text, code, or CSV files

Other kinds say "A preview isn't available for this kind of file." A version over 25 MB says "This version is too large
to preview." Videos and Office files have no such limit. You can still restore a version you can't preview.

### Comparing versions

**Compare** on a version shows what is different between it and the file as it is now. To compare two saved versions
with each other, tap **Compare two versions**, tick two, and tap **Compare**. The earlier one comes first.

- **Text, documents, spreadsheets, and presentations** show line by line what changed. Lines that are gone are marked
  `−` and lines that were added are marked `+`. This covers Quark's own files and the Office files listed above. It
  compares the words, not the pictures or formatting.
- **Pictures and PDFs** are shown side by side, or one above the other on a phone.
- **Videos** can't be compared.

Anything over 5 MB says "This file is too large to compare." Office files don't have that limit.

### Naming a version

Tap **Name current version** to keep a copy of the file as it is right now, under a name you choose, such as "Final
draft". This works for any kind of file on the internal drive. Quark never removes a named version on its own while the
file exists.

**Delete** appears on named versions only. It removes that version for good and leaves the file alone.

### Restoring

**Restore** asks you to confirm. Before it puts the old version back, Quark saves what the file holds now as a version
called "Before restore". Changed your mind? Restore that one.

### How long a folder keeps versions

Quark trims old automatic versions on its own. Unless you change it, it keeps the newest 50 of each file, for up to 90
days. You can choose differently for each folder:

1. Open the folder's menu and choose **Version history**. The sheet says how much space the versions in that folder use.
2. Under **Keep up to**, pick how many automatic versions to keep per file, from 5 to 200.
3. Under **Keep each for**, pick how long, from 7 days to 5 years.
4. Read the line that says what your choice removes, then save. If anything would be removed, Quark asks you to confirm
   first. Removed versions can't be brought back.

The choice covers the files directly in that folder, not the folders inside it. Named versions and each file's newest
version are always kept. You need permission to change the folder.

**Settings → Storage and backups** shows how much space versions use on the whole drive, under **Versions**.

### Limits

- **Internal drive only.** Version history isn't offered on files or folders on a USB drive, anything inside an
  archive, or anything in Trash.
- **256 MB of versions per file**, whatever the folder's setting. When named versions fill that, Quark asks you to
  delete one.
- **It is not a backup.** Versions live on the same drive as the file. If that drive fails, both go. Keep a copy of
  what matters on a second drive. See the [Security Guide](/docs/help/security-guide).

Deleting a file to Trash keeps its history. Restore the file and the history comes back with it.

## If something goes wrong

- **The file I uploaded isn't there.** Look at the **Upload** chip, or tap **Show progress** to see the upload in
  **Settings → Jobs**. A name clash offers **Keep both**, **Replace**, or **Cancel**. A large file that stopped can be
  continued by uploading the same file to the same folder again. If you have more than one drive, look on the
  **Default Storage** drive, or on the drive you picked.
- **A photo I downloaded has no location.** That is the default. See [Photos you download](#photos-you-download).
- **Download went to Files, not Photos.** On a phone, that happens when photo permission was declined, or when the
  photo library won't take that format. The message on screen says which.
- **A photo won't step to the next one.** The folder list didn't load, or the neighbors aren't pictures in that same
  folder. Open the picture from [Photos](/docs/photos) if you want the library's order instead.
- **Version history is empty.** Automatic copies are kept for Quark documents, spreadsheets, and slideshows. A photo or
  a PDF has only the versions you name yourself. A file on a USB drive doesn't offer the menu.
- **I can't find Tree view.** It needs a window at least 900 pixels wide. Make the window wider, or use **List** or
  **Grid**.

## Related

- [Getting Started](/docs/start/getting-started): the Files basics
- [File types](/docs/files/file-types): which kinds of file open in Quark
- [Photos](/docs/photos): uploading and browsing pictures
- [Videos](/docs/videos): the films and shows in your Movies and TV folders
- [Music](/docs/music): the songs among your files, by album, artist, and genre
- [Books](/docs/books): your e-books, PDFs, comics, and audiobooks
- [Trash](/docs/trash): putting a deleted file back
- [Users and sharing](/docs/users#sharing): who can open a file you share
- [Google Takeout](/docs/files/google-takeout): moving a Google export onto Quark
- [Remote Access](/docs/settings/remote-access): using the phone apps away from home

## Nerd Notes

Tree view, tags, and version history were checked against quark v0.72.0, and the rest against v0.70.0.

**Uploads.** `POST /api/v1/files/upload/<folder>?keepBoth=true` takes a multipart field named `files`. `serial` names
the drive. A name already in use is a 409 unless `overwrite` or `keepBoth` says what to do. A batch that stops partway
answers with `landed`, the paths saved before it stopped, and a `409` includes the conflicting path in the error string:
`{"error":"vfs: conflict: /Documents/report.pdf","landed":[]}`. A retry should
resend only the rest. The app does that itself. A request refused up front, such as one for a folder you can't write
to, has no `landed`. A large file goes through a resumable session, `POST /api/v1/files/upload-session`, which takes an
optional `sha256` (64 lowercase hex characters) and refuses the file if the bytes don't match. A resumed upload sends
the same file to the same folder. The **Upload** chip's `3/10` count is the client upload queue.

**Voice memos.** Saved through the ordinary upload route with `keepBoth=true`. The phone apps record mono AAC in an
`.m4a`, about 30 MB an hour. A browser records mono 16 kHz WAV, about 115 MB an hour, because a browser's own WebM
recordings can't be trimmed. Checked against quark v0.72.0.

**Uploads on Jobs.** `GET /api/v1/files/upload-sessions` returns the caller's own sessions: those in flight, oldest
first, then those that ended in the last 24 hours, newest first, at most 50. Sessions live in memory, so a restart
empties the list. `upload_session_changed` events are a hint to refetch. The app marks an upload stalled after 30
seconds without a byte (`UploadConfig.stallAfter`).

**Upload destination.** `resolveUploadSerial` in `lib/utils/upload_destination.dart` picks the drive: the one Files
is filtered to, else the only enabled drive, else the enabled Default Storage drive, else the **Upload to device**
sheet. This is client-side only. The app reads `GET /api/v1/storage/devices`.

**Listing.** In `GET /api/v1/files`, a folder that the unified view merged carries a `devices` array naming every
drive it exists on, such as `[{"serial":"","name":"Built-in storage"}]`. The internal drive's serial is empty.

**Name search.** `GET /api/v1/files/search?query=` returns at most `MaxSearchResults` (500) readable files, from
`pkg/util/fileutil/list.go`. An empty query returns an empty list. `serial` limits the search to one drive. This does
not read file contents.

**Content search.** `GET /api/v1/files/search/content?q=` searches indexed text in a PostgreSQL `tsvector` column.
`searchutil.MaxExtractBytes` is 512 KB, so bytes past that are not indexed. `limit` defaults to 50 and caps at 200. PDF,
Office, images, video, and audio are not indexed. EPUB and FB2 books are, since v0.71.0, but no page shows those matches
yet. The Docs, Sheets, and Slides pages call this.

**Photo stepping.** `FileViewerPage` in `lib/pages/file_viewer_page.dart` lists the photo's folder on that file's
drive only, keeps entries whose `fileKindForName` is `FileKind.image`, and sorts names with `toLowerCase`. SVG is
`FileKind.svg`, so it is not in the sequence. A failed list, or a name missing from the list, leaves `onLoadImage`
null and the viewer on that one photo.

**Downloads and photo metadata.** `GET /api/v1/files/download` takes `stripLocation` and `stripCamera`, each `true`
or `false`. Anything else is a 400. Left out, a download through `downloadToken` and a folder zip follow the
account's `removeDownloadLocation` (on unless turned off) and `removeDownloadCamera` (off unless turned on) settings
from `/api/v1/settings/me`. Any other request, such as a plain bearer-token `GET`, returns the stored bytes. The app
sends both parameters on every single-file download. JPEG, PNG, and WebP are stripped in place at the same length, so
`Range` requests still work. The response header `X-Quark-Metadata-Removed` is `true` when metadata was removed and
`false` when the type can't be stripped yet (HEIC, TIFF, RAW, video). A zip ends with `location-not-removed.txt`
instead. A photo whose metadata can't be read is left out of a zip, and that file says so. `format=jpeg` converts
camera RAW and other images the Quark decodes. HEIC and HEIF are served as they are: the Quark decodes them for
thumbnails and previews, not for downloads. The **Most compatible (JPEG)** download is converted on the client
(`lib/services/photo_jpeg_download.dart`), under the account setting `photoDownloadFormat`.

**Phone downloads.** `downloadDestinationFor` in `lib/services/download_destination.dart` sends `.jpg`, `.jpeg`,
`.png`, `.gif`, `.heic`, `.heif`, `.webp`, `.tif`, `.tiff`, `.bmp`, and `.dng` to the photo library as images, and
`.mp4`, `.m4v`, `.mov`, and `.3gp` as video. Everything else uses the save dialog. iOS asks for add-only access.
Declining calls `Errors.photoLibraryAccessDenied`. Viewers share `downloadViewedFile`, which shows `Downloaded <name>`
unless the dialog is canceled.

**Moving a selection.** **Move selected** has no route of its own. The app sends one `PUT /api/v1/files` per item.

**Archives.** `DefaultArchiveLimits` in `pkg/util/fileutil/archive.go`: 100,000 entries, 10 GiB per entry, 256 GiB
total, depth 128. Password-protected archives are refused. The extension list mirrors `file_kind.dart`.

**Tree view.** Tree shows at 900 pixels and up (`QuarkSplitView.collapseBreakpoint`). The view mode is stored per
device. Folders load as they are opened. The pane on the right is `EmbeddedFileViewer`: a `.qdoc`, `.qsheet`, or
`.qslide` opens its editor there only when the account has that app, and otherwise gets the details page.

**Tags.** Tags are rows in PostgreSQL, in the same store as photo tags, and are never written into the file. A name is
1 to 64 characters, and an account can have 1,000 tags. Choosing several tags matches items that carry all of them.

| Route                                        | What it does                                                  |
| -------------------------------------------- | ------------------------------------------------------------- |
| `GET /api/v1/files/tags`                     | Lists your tags with how many items carry each                |
| `POST /api/v1/files/tags`                    | Creates a tag. Body `{"name": …}`                             |
| `PATCH` and `DELETE /api/v1/files/tags/<id>` | Renames a tag, or removes it from everything                  |
| `POST /api/v1/files/tags/apply`              | Adds and removes tags on up to 1,000 items                    |
| `GET /api/v1/files/tags/item?relPath=<path>` | Lists your tags on one file or folder. `serial` names a drive |
| `GET /api/v1/files/by-tag`                   | Lists the files and folders that carry every tag asked for    |

**Versions.** Automatic snapshots run only for `.qdoc`, `.qsheet`, and `.qslide` (`IsVersioned` in
`internal/versions/store.go`), whenever something replaces the file. The menu offers **Version history** for any file or
folder on the internal drive (empty serial), outside an archive. On a folder it opens the retention settings.

| Route                                            | What it does                                              |
| ------------------------------------------------ | --------------------------------------------------------- |
| `GET /api/v1/versions?path=<file>`               | Lists a file's versions, newest first                     |
| `POST /api/v1/versions`                          | Snapshots the file. Body `{"path": …, "label": …}`        |
| `GET /api/v1/versions/<id>/content?path=<file>`  | Streams one version's content                             |
| `POST /api/v1/versions/<id>/restore?path=<file>` | Restores it. Answers `{restored, backup}`                 |
| `DELETE /api/v1/versions/<id>?path=<file>`       | Deletes a named version. Retention removes automatic ones |
| `GET /api/v1/versions/retention`                 | A folder's retention, and the space its versions use      |
| `GET /api/v1/versions/retention/preview`         | What a change would remove                                |
| `PUT /api/v1/versions/retention`                 | Saves it and queues a `version-retention` job             |

`POST /api/v1/versions` makes a named version unless `kind` says otherwise, and a named version needs a `label` of up
to 100 characters. Without one the answer is 400 `fileversionutil: invalid label`. Content identical to the newest
version isn't copied again: the answer has `created: false`. Restore without `?path=` is 400
`fileversionutil: invalid path`. Retention defaults to 50 automatic versions and 90 days, with at most one automatic
snapshot every 10 minutes. A folder can set 1 to 200 versions and 1 to 1825 days, stored in
`.quark-versions/.quark-version-policy.json` beside its files. The 256 MiB cap per file is fixed. Preview refuses kinds
without a viewer, and anything over 25 MB (`FileVersionsSheet.maxPreviewBytes`). Compare stops at 5 MB a side
(`maxCompareBytes`). Office files are exempt from both, because the Quark reads the version itself: the
`/api/v1/previews/*` routes take a `version` id. A video version streams with `Range` support. Stores live beside the
file, so they are not a second copy.
