---
title: Moving from Google with Google Takeout
description: Download a copy of your Google Photos and Drive, then bring it into Quark
navigation:
  title: Google Takeout Guide
  order: 3
---

# Moving from Google with Google Takeout

Google Takeout lets you download a copy of what you keep with Google: your photos, your Drive files, and more. This
guide walks you through getting that copy and bringing it into Quark, where it lives on your own drive at home.

You will need a computer with a web browser, and some time. Google can take a while to prepare a large export.

## How to use it

### Step 1: Ask Google for your export

1. Go to **[takeout.google.com](https://takeout.google.com)** and sign in if asked.
2. You'll see a list of Google products. Click **Deselect all**, then tick only the ones you want:
   - **Google Photos**: your photos and videos
   - **Google Drive**: your documents, spreadsheets and other files
3. Click **Next step**.
4. Under **Delivery method**, choose **Send download link via email**.
5. Set the file type to **.zip** and pick a size. **2 GB** works well, because smaller files are easier to upload.
6. Click **Create export**.

Google can take a few minutes or a few days, depending on how much you have. It emails you when the export is ready.

> **Good to know:** A large photo library often comes as several zip files, numbered `-001`, `-002` and so on. That's
> normal. Repeat the steps below for each one.

### Step 2: Download your export

1. Open the email from Google.
2. Click the download link for each zip file.
3. Save them somewhere easy to find, such as your **Downloads** folder.

### Step 3: Upload to Quark

Your files go from your computer straight to your Quark. They don't pass through anyone else's cloud on the way.

Do this at home, on your home WiFi. In a web browser, Quark works only at home. Big zip files upload fastest there
anyway.

1. Open Quark in your browser and go to **Files**.
2. If you like, tap **New folder** and make a folder for your Google data, such as `Google Import`. Open it.
3. Tap **Upload** and pick your zip files. If a small menu opens first, choose **Files**. You can pick several zip
   files at once.
4. Wait for the upload to finish. Large files can take a while. To watch each file's progress, open the **Upload**
   menu and choose **Show progress**.

If your Quark has more than one drive, the zips go to its default drive. [Files](/docs/files#more-than-one-drive)
explains how to pick another.

### Step 4: Bring photos into Photos, or unpack the zip

A Google Photos export is a zip whose name starts with `takeout-`. To keep the dates and albums Google stored:

1. Find the zip in **Files**. If Google sent several zips of the same export, put them in one folder.
2. Open the zip's menu and choose **Import into Photos**.
3. Wait for the job to finish. Photos appear in **Photos** while it runs.

The photos and videos land in a **Google Photos** folder beside the zips. Each photo keeps the date it had in Google
Photos, including a date you corrected there. Each Takeout album becomes an album of the same name. A photo already
on your Quark is not stored twice. **Import summary.txt** in that folder counts what was imported and what was
skipped. Running the import again on the same zip imports nothing new.

You can still unpack a zip instead, for Drive files or if you want the raw export:

### Unpack the zip files

A zip file is a bundle. To get your photos and files out of it:

1. Find the zip file in **Files**.
2. Right-click it, or tap its **⋮** menu.
3. Choose **Extract here**. While it works, the menu reads **Extracting...**. Large zips take a while.

Your files land in a new folder beside the zip, with the same name. For example, `takeout-001.zip` becomes a folder
called `takeout-001`. If a folder with that name is already there, Quark leaves it alone and adds a number to the new
one instead, such as `takeout-001_(1)`. The new folder appears only once everything is unpacked.

Once you have checked the new folder, you can delete the zip to free up space.

> **How Google arranges photos:** Inside the new folder you'll find a `Google Photos` folder, with folders inside it
> such as `Photos from 2022`. Next to each photo there is a small `.json` file. That is Google's notes about the photo.
> You can keep those files or delete them. Your photos are the `.jpg`, `.heic` and `.mp4` files.

### Step 5: Enjoy your files

Your photos and documents now live on your Quark, at home. Anyone in your household who signs in can find what you
share with them.

- Browse everything in **Files**.
- See your pictures and videos in **Photos**. After **Import into Photos**, they are already there, with their dates
  and albums. After **Extract here**, Quark finds pictures in your files on its own, and the dates follow the files.

If you have told Photos to show **Only these folders**, in **Settings → Apps and notifications → Folders in Photos**,
your new Takeout folder is hidden from Photos until you add it to that list. The files are still in **Files**.

## Tips

**Start small.** Try one year of photos first, to get comfortable, before you bring over everything.

**Several zip files?** Upload them all. For a Photos export, **Import into Photos** on any one zip reads every
`takeout-` zip of that export in the same folder. For other zips, unpack each one.

**A zip inside a zip?** Sometimes Google puts zips inside the export. Unpack the outer one, then use **Extract here** on
the zips you find inside.

**What about Google Docs, Sheets and Slides?** Google exports them as Microsoft Office files (Word, Excel and
PowerPoint) or as PDFs. Here is what Quark does with each:

- **PowerPoint files** open in [Slides](/docs/slides#powerpoint-in-and-out). Use **Import PowerPoint** in Slides, or
  **Open as presentation** from the file's menu in **Files**.
- **Excel files** open in **Files** to read. To edit one, tap **Open as Quark sheet** at the top. Your original file
  stays as it is. See [Sheets](/docs/sheets#bring-a-spreadsheet-into-quark).
- **Word files** open in **Files** to read. To edit one, tap **Open as Quark doc** at the top of the document. Quark
  makes a copy you can edit in [Docs](/docs/docs) and leaves your Word file as it is. The copy leaves out pictures
  and flattens tables. See [Word documents](/docs/files/file-types#word-documents).
- **PDFs** show up in [Books](/docs/books), along with your e-books.

## What about other Google services?

This guide covers Photos and Drive. Takeout can also export other things, such as your Gmail and Google Calendar.
Quark can keep the Gmail files safe in **Files**, but it can't open them yet. A Google Calendar export is an `.ics`
file, and Calendar can bring it in: open **Calendar**, tap **Sync**, then **Import .ics file**. See
[Calendar](/docs/calendar).

## If something goes wrong

- **The upload stopped.** Check that you are still on your home WiFi, then upload that zip again. Quark picks up a
  big file where it stopped.
- **My photos aren't in Photos.** Check **Settings → Apps and notifications → Folders in Photos**. An **Only these
  folders** list leaves out every folder that isn't on it.
- **Extract here isn't in the menu.** It only appears on zip files and other archives. A zip that is still inside
  another zip has to come out first.
- **Extract here failed.** Quark refuses zips that are locked with a password. Download a fresh export from Google,
  without a password, and try again.

Still stuck? See [Help & Support](/docs/help).

## Related

- [Files](/docs/files): uploading, folders, and [Extract here](/docs/files#extract-here)
- [Photos](/docs/photos): browsing and sorting your pictures
- [Slides](/docs/slides): presentations, including PowerPoint files
- [File types](/docs/files/file-types): what opens inside Quark, Word documents included

## Nerd Notes

Checked against quark v0.70.0. **Import into Photos** is on a zip whose name starts with `takeout-`
(`docs/user-journeys/photos.md`, JN-PH-071).

**Where Extract here puts things.** `POST /api/v0/files/extract` unpacks into a hidden staging folder, then moves it
into place beside the archive, named after the archive without its extension (double extensions such as `.tar.gz`
included). On a name clash it picks a free name in the form `name_(1)` and never merges. A failed run deletes the
staging folder (`pkg/util/fileutil/archive.go`, `pkg/util/storageutil/extract.go`, `storageutil.go`). Links inside the
archive are skipped, and encrypted archives are refused. The menu only offers it on an archive that isn't itself
inside another archive (`lib/widgets/file_browser/file_browser_view/file_menu.dart`).

**Limits.** `DefaultArchiveLimits`: 100,000 entries, 10 GiB per entry, 256 GiB decompressed in total, 128 path segments
deep.

**Archive types.** `.zip`, `.rar`, `.7z`, `.tar`, `.tar.gz`/`.tgz`, `.tar.bz2`/`.tbz2`/`.tbz`, `.tar.xz`/`.txz`,
`.tar.zst`/`.tzst`, single-file `.gz`/`.bz2`/`.xz`/`.zst`, and the zip-based `.cbz`, `.cb7`, `.jar`, `.apk` and `.whl`.

**PowerPoint.** `POST /api/v0/files/import/pptx` converts `.pptx`, `.pptm` or `.ppsx` into a Quark presentation
(`internal/server/api/v0/files/import_pptx.go`, `pkg/util/pptxutil`). The original file is left in place.

**Excel.** Opening a workbook asks **Convert to .qsheet?** and writes a new `.qsheet` beside it. The workbook is not
modified.

**Word.** A `.docx`, `.docm`, `.odt`, or `.rtf` opens in the read-only document viewer, which reads
`GET /api/v0/previews/document`. **Open as Quark doc** calls `POST /api/v0/files/convert/document`, which writes a
sibling `.qdoc` and leaves the original in place. A `.qdoc` of that name already there is a 409 unless `overwrite`
is asked for.

**Photos.** `GET /api/v0/photos` lists every readable `image/*` file, HEIC included (`pkg/util/photoutil/list.go`).
With `includeVideos=true`, which the app sends, videos are listed beside them with `isVideo` and `durationMs`. A Live
Photo's companion video is folded into its photo and not listed on its own. The account's `photoFolders` setting
(`/api/v0/settings/me`) leaves out the folders it excludes, or everything outside the folders it includes, and the
listing then carries `folderFilter: true`.
