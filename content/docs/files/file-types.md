---
title: File Types
description: Which files open inside Quark, which only download, and what each viewer can do
navigation:
  title: File Types
  order: 2
---

# File Types

When you tap a file in **Files**, Quark looks at the letters after the dot in its name and picks a viewer or an
editor. If it has neither, you get a details page with **Download**. This page is the list, so you know what will
happen before you move a folder over.

For uploading, downloading, archives, search, and Trash, see [Files](/docs/files).

## How to use it

1. Open **Files** and go to the folder that holds the file.
2. Tap the file.
3. Quark opens the matching viewer, or a details page with **Download**.
4. On the iPhone and Android apps, a details page also has **Open with…**, which hands the file to another app on your
   phone. A browser doesn't have that button.

Nothing on the details page converts the file. It stays on your drive as it is.

## At a glance

| Kind of file            | Examples                             | What tapping it does                         |
| ----------------------- | ------------------------------------ | -------------------------------------------- |
| Quark docs and sheets   | `.qdoc`, `.qsheet`, `.qslide`        | Opens the Docs, Sheets, or Slides editor     |
| Plain text              | `.txt`, `.rst`, `.env`               | Opens the text editor                        |
| Markdown                | `.md`, `.markdown`                   | Opens a rendered view, with **Edit**         |
| Code, config, and logs  | `.json`, `.yaml`, `.py`, `.log`      | Opens a read-only code viewer, with **Edit** |
| Word, OpenDocument, RTF | `.docx`, `.docm`, `.odt`, `.rtf`     | Opens a read-only document viewer            |
| Pictures                | `.jpg`, `.png`, `.heic`, `.svg`      | Opens the image viewer                       |
| PDF                     | `.pdf`                               | Opens the PDF reader                         |
| E-books                 | `.epub`, `.mobi`, `.azw3`, `.fb2`    | Opens the book reader                        |
| Comics                  | `.cbz`, `.cbr`, `.cb7`, `.cbt`       | Opens the comic reader                       |
| Audiobooks              | `.m4b`                               | Opens the audiobook player                   |
| Video                   | `.mp4`, `.mov`, `.mkv`, `.webm`      | Opens the video player                       |
| Audio                   | `.mp3`, `.m4a`, `.flac`, `.wav`      | Opens the audio player                       |
| 3D models               | `.stl`, `.obj`, `.ply`, `.3mf`       | Opens the 3D viewer                          |
| G-code                  | `.gcode`, `.gco`, `.g`               | Opens the toolpath, one layer at a time      |
| PowerPoint              | `.pptx`, `.pptm`, `.ppsx`            | Opens a read-only presentation viewer        |
| Excel                   | `.xlsx`, `.xlsm`                     | Opens a read-only workbook viewer            |
| CSV                     | `.csv`                               | Offers to convert it to a Quark sheet        |
| Archives                | `.zip`, `.tar`, `.gz`, `.7z`, `.rar` | Opens like a folder                          |
| Everything else         | `.xls`, `.ods`, `.odp`               | Details page with **Download**               |

Quark decides by the extension, not by what is inside the file. A photo opened from Files can also step through the
other pictures in that folder. See [A photo opened from Files](/docs/files#a-photo-opened-from-files).

## What does not open in Quark

Older Office files (`.doc`, `.xls`, `.ppt`), OpenDocument spreadsheets and presentations (`.ods`, `.odp`), Office
templates, and any kind not listed above don't open inside Quark. Tapping one shows its name and type, with
**Download** and, on the phone apps, **Open with…**.

For an `.ods` or `.odp` file, or a newer Office template such as `.dotx`, that page also shows what the file says about
itself, such as its title, author, and dates. See [Document properties](#document-properties).

Newer Word, PowerPoint, and Excel files do open, to read. See [Word documents](#word-documents),
[PowerPoint presentations](#powerpoint-presentations), and [Excel workbooks](#excel-workbooks).

Quark slideshows (`.qslide`) open in the Slides editor. Slides is part of the app. There is no switch to turn it off.

## Documents and text

**Quark documents, spreadsheets, and slideshows** (`.qdoc`, `.qsheet`, `.qslide`) open in Quark's own editors.

**Plain text** (`.txt`, `.rst`, `.env`) opens in the text editor, ready to type in. There is no formatting and no
syntax coloring there.

**Markdown** (`.md`, `.markdown`) opens rendered, with headings, lists, links, and tables laid out. A quote that starts
with a label in brackets is drawn as a colored callout. These five are recognized:

- `> [!NOTE]`
- `> [!TIP]`
- `> [!IMPORTANT]`
- `> [!WARNING]`
- `> [!CAUTION]`

Each one shows a title, Note, Tip, Important, Warning, or Caution, and the lines you wrote under it.

Then:

- **Source** shows the raw text, and **Rendered** switches back.
- **Edit** opens the file in the text editor.
- A link to another file on your Quark opens that file. A web link opens in your browser.
- A picture from your Quark shows right away, including an SVG drawing. A picture hosted on the web waits until you
  tap **Load remote image**, because loading it tells that website someone opened the file. An SVG on the web uses
  that same button.
- HTML written inside the file shows as plain text. It is not turned into a web page.

**Diagrams.** A Markdown file can hold a Mermaid diagram: a block that starts with ` ```mermaid `. In a web
browser and in the iPhone and Android apps, Quark draws it as the flowchart, sequence diagram, or other diagram it
describes, in the app's colors. A wide diagram shrinks to fit. **Source** still shows the text behind it.

The drawing happens inside the app, with no internet connection. A diagram can't load anything from the web or reach
the rest of the app. The desktop apps don't draw diagrams. They show the block as code.

**Code, config files, and logs** open in a read-only code viewer with syntax coloring, line numbers, **Wrap lines**,
and **Search**. A large log loads 256 KB at a time as you scroll, so it still opens. Search only looks through what has
loaded so far. **Edit** opens the file in the text editor, once the viewer has loaded all of it.

### Word documents

Tapping a Word document (`.docx` or `.docm`), an OpenDocument text file (`.odt`), or a rich text file (`.rtf`) opens
it to read. You see its headings, lists, tables, and pictures, with bold, italic, underline, and links. Nothing is
downloaded to your device to read it.

You can't type in this view. To edit the document:

1. Tap **Open as Quark doc** in the top bar.
2. Quark saves a copy beside the original, with the same name ending in `.qdoc`, and opens it in
   [Docs](/docs/docs). The original file is not changed.
3. If a `.qdoc` with that name is already there, choose **Open existing**, **Replace**, or **Cancel**.
4. If the copy couldn't hold everything, Quark lists what was left out first. Choose **Open** or **Not now**.

What to expect:

- The copy leaves out pictures and turns each table row into one line. A Quark doc can't hold either yet.
- Text color and highlighting are not shown, so the page stays readable in the dark theme.
- A very long document is shown up to a limit, with a notice at the top.
- Macros in the document never run. A picture the document links to on the web is never fetched.
- **Download** saves the original file.
- A document Quark can't read says "Couldn't open the document", with **Retry**. **Download** still works.
- A document inside an archive only downloads. Extract the archive first.

Older `.doc` files are not read. They get the details page with **Download**.

### PowerPoint presentations

Tapping a `.pptx`, `.pptm`, or `.ppsx` file opens it to read, one slide at a time. Step through it with the previous and
next buttons. On a wide window there is also a strip of small slides to pick from. **Speaker notes** shows or hides the
notes.

- **Present** fills the window, starting from the slide you are on.
- **Open as Quark slides** saves a copy beside the original that you can edit in [Slides](/docs/slides), and opens it.
  The PowerPoint file is not changed. If the copy couldn't hold everything, Quark lists what was left out first.
- **Properties** shows details about the file. See [Document properties](#document-properties).
- **Download** saves the original file.

If Quark can't draw something in the file, a notice at the top says "Some parts of this presentation could not be
shown." Macros never run.

The file's menu in Files also has **Open as presentation**, which makes the same editable copy without opening the
viewer first. You can do it from **Slides** too, with **Import PowerPoint**. Pictures copied out for the slideshow stay
out of [Photos](/docs/photos).

OpenDocument presentations (`.odp`) are labeled as presentations in Files, but Quark can't show their slides yet. They
get the details page. So do older `.ppt` files. To use one in Quark, save it as `.pptx` in the app that made it.

### Document properties

**Properties**, the **(i)** button at the top of the Word, PowerPoint, Excel, and Markdown viewers, shows what a file
says about itself: its title, author, subject, when it was created and changed, and the app that made it. It also
counts words, slides, or sheets. Details the file doesn't have are left out. A Markdown file shows only its word and
character counts.

### Spell check

On the iPhone and Android apps, the text editor underlines misspellings in `.txt`, `.md`, `.markdown`, and `.rst`
files. Code, `.log`, and `.env` files are not checked. In a browser, nothing is underlined.

## Spreadsheets from elsewhere

### Excel workbooks

Tapping an `.xlsx` or `.xlsm` file opens it to read. Switch sheets with the tabs, and select a cell to see all of it.
You can copy cells, but you can't change them. A formula shows the last result Excel saved. Macros never run.

To edit the workbook, tap **Open as Quark sheet**. Quark makes a Quark spreadsheet with the same name next to the
original and opens it in [Sheets](/docs/sheets). The original file is not changed. If a `.qsheet` with that name is
already there, choose **Open existing**, **Replace**, or **Cancel**. [Sheets](/docs/sheets#from-excel) lists what comes
across.

**Properties** and **Download** are in the top bar too.

Older `.xls` workbooks and OpenDocument spreadsheets (`.ods`) can't be read or converted. They get the details page with
**Download**.

### CSV files

Tapping a `.csv` file asks **Convert to .qsheet?** Choose **Convert** and Quark makes a new Quark spreadsheet with the
same name next to the original, then opens it. The original file is not changed or deleted.

A CSV does not ask about a spreadsheet that is already there. Converting it again replaces the `.qsheet` of the same
name, including any edits you made to it.

## Photos and pictures

JPEG, PNG, GIF, WebP, HEIC, HEIF, AVIF, JPEG XL, BMP, TIFF, and raw camera files open in the image viewer. SVG drawings
open in their own viewer.

- **BMP, TIFF, and raw camera files** are turned into a JPEG by your Quark for viewing. The original file is not
  changed. Every common raw format counts, including `.cr2`, `.cr3`, `.nef`, `.arw`, `.dng`, `.orf`, `.rw2`, `.raf`,
  `.pef`, and `.x3f`. For a raw file, Quark shows the preview picture the camera saved inside it.
- **HEIC and HEIF** (the iPhone's format) are shown from a screen-sized copy your Quark makes, so they open in any app or
  browser. The original is untouched, and **Download** still saves it.
- **AVIF and JPEG XL** (`.avif`, `.jxl`) open in the viewer. Your Quark makes the thumbnail, and a JPEG to show.
- A JPEG XL over 24 megapixels, or over 64 MB, is too large for your Quark to read. The viewer shows it where your device
  can, and otherwise says "This photo can't be shown here. You can still download it."
- **HDR photos** show brighter highlights on an HDR screen in the iPhone and Android apps and in some browsers. See
  [A photo's menu and the viewer](/docs/photos#a-photos-menu-and-the-viewer).
- **Thumbnails in the file list.** Every format above gets a small picture, except SVG. A tile that has no preview says
  why. See [Photos](/docs/photos#if-something-goes-wrong).
- A very large TIFF, such as a big scan, still opens. The viewer shows it at 4096 pixels on its long side.
  **Download** saves the full-size original.

For albums and favorites, see [Photos](/docs/photos).

## PDF

A PDF opens in Quark's own reader, in a browser and in the phone apps. It opens at the page where you stopped, on any
device you sign in to. You can read one page, two pages, or a scrolling column, search it, and add bookmarks,
highlights, and notes. The file itself isn't changed.

**More** has **Download**. The phone apps also have **Open with…**. A browser that can show PDFs itself also has
**Open in the browser's viewer**, for printing or filling in a form. A PDF inside an archive only downloads.

[Reading a PDF](/docs/books#reading-a-pdf) has the rest.

### Books

E-books, comics, and audiobooks open in readers of their own:

- **E-books** (`.epub`, `.mobi`, `.azw3`, `.azw`, `.fb2`, `.fb2.zip`, `.fbz`) open in the book reader.
- **Comics** (`.cbz`, `.cbr`, `.cb7`, `.cbt`) open in the comic reader.
- **Audiobooks** (`.m4b`) open in the audiobook player.
- **Plain text** (`.txt`) opens as text. To read a long one like a book, choose **Read as a book** in its menu.

A book locked by the store that sold it doesn't open. Quark says so and offers **Download**. So does a picture book with
a fixed page design.

**Books**, in the app menu, gathers all of these except plain text, whatever folder or drive they are on. See
[Books](/docs/books).

## 3D models

STL, OBJ, PLY, and 3MF files open in a 3D viewer you can turn, pan, and zoom. glTF (`.gltf`) and binary glTF (`.glb`)
open there too.

A 3MF file is a package, the kind a 3D printer's software writes. Quark reads the model inside it. The file, and the
model pieces it unpacks, share one size cap with the other formats.

Under the model, a strip of numbers tells you about it:

- Its size along X, Y, and Z, its surface area, and its volume. If the model has gaps in its surface, the volume is
  an estimate and the strip says "mesh is open".
- **Units** offers **File units**, **Millimeters**, or **Inches**. A model file doesn't record its unit, so this only
  labels the numbers. It doesn't convert them.
- **Bed** checks whether the model fits a 3D printer's bed: **Prusa MINI**, **Creality Ender-3**, **Prusa MK4**, or
  **Bambu Lab X1 / P1**. It reads **Fits** or **Too big for**, and tries the model turned a quarter on the bed too.
  With **File units** chosen, the line ends "if in mm", because Quark is assuming millimeters.

STL, OBJ, and PLY files get a small picture in the Files list and grid. The app draws it the first time the model is
opened or its tile comes up, so a new file shows a plain icon at first. 3MF and glTF files, models over the size
caps, and models inside an archive keep the icon.

A model over 64 MB, with more than 2 million triangles, or that takes too long to open, shows its details and
**Download** instead. The note says why: too big, too detailed, or too slow to open. The file itself is unchanged.

A `.gltf` file can name other files in the same folder, and those count toward the 64 MB cap. Quark does not follow a
reference outside that folder.

## G-code

A `.gcode`, `.gco`, or `.g` file opens as a toolpath, seen from above. The viewer starts on the top layer, so the
whole print shows. **Layer below** and **Layer above**, or the layer slider, move one layer at a time. The line under
the view reads like **Layer 12 of 80 · Z 2.40 mm**. **Travel moves** shows or hides the moves where the nozzle
travels without printing. A very large file shows its lower layers and says it was cut short. The file is not changed.

Under the model, the viewer shows its size along each side, its surface area, and its volume. If the model has gaps in
its surface, the volume says so, because it is then only an estimate. A model file does not record whether it is in
millimeters or inches, so the numbers start without a unit. The **Units** chip picks **File units**, **Millimeters**,
or **Inches**. It only labels the numbers. It doesn't convert them.

The **Bed** chip checks whether the model fits on a 3D printer: **Prusa MINI**, **Creality Ender-3**, **Prusa MK4**, or
**Bambu Lab X1 / P1**. It checks the model standing the way the file has it, and turned a quarter on the bed if that
helps. In file units, it reads the numbers as millimeters and says "if in mm".

STL, OBJ, and PLY models get a picture in the Files list and grid. The app draws it the first time someone opens the
model, or when its tile first comes up empty, and stores it on your Quark. That takes permission to change the file.
A model too big for the viewer keeps the plain file icon. 3MF and glTF models show the icon too.

## Video and audio

### Playing

Videos open in the video player, and audio files in the audio player. Both have a **Playback speed** menu, from 0.5x to
2.0x. In the video player, **Space** plays and pauses, the left and right arrow keys skip back and forward 10 seconds,
and `?` lists the shortcuts. The audio player has **Download** in its top bar. To save a video that is playing, use
**Download** on its file menu in Files. If a video won't play, the player offers **Download** there instead.

Quark doesn't change the file to play it. Your browser or phone plays it as it is, so a format it can't play won't
play in Quark either:

- For a `.mov`, `.avi`, `.mkv`, `.wmv`, `.flv`, `.3gp`, or `.ts` that won't play, the player says the format or its
  container isn't supported for in-browser playback and offers **Download**.
- A video that opens but shows no picture says "This video's codec isn't supported for in-browser playback. Download
  the file to watch it locally."
- Any other video that won't play says "This video won't play here. It may be damaged, or in a format this browser
  can't play."
- Audio that won't play says "Unable to play this audio file. The format may not be supported by this browser."

A download from one of these viewers says **Downloaded** and the file's name. On a phone, a picture or a supported
video goes to Apple Photos or the gallery. See [Downloading](/docs/files#downloading).

Quark remembers where you stopped in a video and opens it there next time. A video you stopped near the end counts as
watched and starts from the beginning. **More options** (the three-dot button) has **Mark as watched** and **Mark as
unwatched**. Your place is your own: someone else opening the same video starts at the beginning. Moving or renaming a
video starts it over. Videos you are part way through are listed under **Continue watching** at the top of Files.

The player also has **Subtitles**, and **Chapters** when a video has them. Films and shows in folders named **Movies**
and **TV** get a page of their own, with posters and seasons. [Videos](/docs/videos) covers all of that.

### Audio and recordings

The audio player keeps playing when you close it. A small bar at the bottom of the app has pause, next, and stop.
**Queue** shows what plays next, and **Lyrics** shows a song's words when it has them. [Music](/docs/music) covers both.

A recording shows its waveform in place of the plain progress bar, with louder parts drawn taller. Tap or drag along it
to jump. WAV, M4A, and Opus files get one the first time a device that can measure them opens the file, and your Quark
keeps it for next time. Any other file keeps the plain bar.

**More options** (the three-dot button) has two tools for tidying a recording:

- **Rename…** changes the name and keeps the ending, such as `.m4a`. A name already used in that folder is refused.
- **Trim…** shows a bar with two handles. Drag them to the start and end you want, then tap **Save Clip**. The clip is
  a new file beside the recording, named like `memo_trimmed.m4a`. The original is not changed. **Cancel** leaves trim
  mode.

Trimming works on M4A and WAV files, which is what a [voice memo](/docs/files#voice-memos) is saved as. For a file it
can't cut, Quark says "Your Quark can't trim this recording. It may be damaged, or in a format it can't cut."

Audio of 20 minutes or more, and any `.m4b` audiobook, gets extra controls: skip back 15 seconds or forward 30, a sleep
timer, bookmarks, and speeds up to 3x. It also picks up where you stopped.

### Video tools

The video player's **More options** menu has three tools. Each one saves a new file next to the video, and none of them
change the original. You need permission to save files in the video's folder.

**Save Frame** saves the picture on screen as a new image. Quark tells you its name: "Frame saved as …".

**Trim Clip** lets you pick a start and an end. **Save Clip** writes the piece as a new file named like
`holiday_trimmed.mp4`, and **Cancel** leaves trim mode. While the clip is saving, the bar shows progress and
**Cancel**. Trimming copies the video without re-encoding it, so it is fast and keeps full quality. If a video can't
be cut at exactly the point you chose, the saved message says where the clip starts instead. MPEG-TS (`.ts`) videos
and some MP4s recorded in fragments can't be trimmed. Quark says so as soon as you
pick **Trim Clip** on a `.ts` video. For a fragmented one it says "This video was saved in a streaming layout your
Quark can't trim. Download it to edit it on your computer."

**Convert…** moves the video into a different container: MP4, MOV, MKV, WebM, M4V, 3GP, 3G2, or TS. It's also on a
video's file menu in Files, as **Convert video**. Quark offers only the containers that can hold that video as it is.
The new file gets the same name with the new extension, like `holiday.mp4` next to `holiday.mkv`.

Some containers can't hold everything a video carries. If the one you pick would lose something, such as subtitles or
chapters, the **Convert video** box says so before you start, like "This version won't keep the subtitles." You can pick
another format, or tap **Convert** anyway. The original keeps everything.

A conversion runs in the background. Quark says **Conversion started**, and **View** takes you to **Settings → Jobs**,
where you can follow it.

### What Convert can and can't fix

Convert copies the picture and sound exactly as they are and changes only the wrapper around them. It never re-encodes
the video, so the quality is the same and it is quick.

That fixes a video your device refuses because of the wrapper, such as an `.mkv` that holds ordinary H.264 video when
your phone only takes `.mp4`. It can't fix a video your device refuses because of how the picture itself is encoded.
The new file holds the same encoding, so it won't play there either.

## If something goes wrong

- **I tapped an office file and only saw Download.** Older `.doc`, `.xls`, and `.ppt` files, and OpenDocument
  spreadsheets and presentations (`.ods`, `.odp`), don't open in the app. Use **Download** or **Open with…**.
- **I can't type in a Word document.** The viewer is read-only. Tap **Open as Quark doc** to get a copy you can edit.
- **I can't edit a PowerPoint or Excel file.** Those viewers are read-only too. Tap **Open as Quark slides** or **Open as
  Quark sheet**. If the button isn't there, your account doesn't have Slides or Sheets. Ask an admin.
- **A Markdown alert looks like a quote.** The marker has to be `> [!NOTE]` (or Tip, Important, Warning, Caution) at
  the start of the quote. Other quote styles stay quotes.
- **A diagram in a Markdown file shows as code.** Quark couldn't draw it and says why under the block: "Couldn't draw
  this diagram, so its source is shown instead." or "This diagram is too long to draw, so its source is shown
  instead." The desktop apps always show the code, with no note.
- **A picture in a Markdown file is a button.** It is hosted on the web. Tap **Load remote image** if you want it.
  Quark waits so that opening the file does not contact that site on its own.
- **A HEIC photo shows nothing.** Your Quark couldn't read it. It may be damaged, animated, or too large. Open it once in
  the iPhone or Android app, or in Safari, or download it.
- **A PDF says "Couldn't open the file."** Quark v0.72.0 has a fault that can stop PDFs from opening in a web browser.
  Tap **More**, then **Download**, or open it in the phone app.
- **A 3D model shows a note instead of the model.** It is over 64 MB, too detailed, or too slow to open. **Download**
  still works.

## Related

- [Files](/docs/files): uploads, downloads, archives, search, and Trash
- [Photos](/docs/photos): albums, favorites, and a slideshow on a spare screen
- [Books](/docs/books): your e-books, PDFs, comics, and audiobooks
- [Videos](/docs/videos): your films and shows, with posters, subtitles, and chapters
- [Music](/docs/music): your songs, albums, playlists, and the play queue
- [Getting Started](/docs/start/getting-started): the first hour with Quark

## Nerd Notes

The Office file sections, books, comics, audiobooks, and PDFs were checked against quark v0.72.0, and the rest
against v0.70.0.

**Routing.** The client extension table is `lib/utils/file_kind.dart`. The server's `fileType` is a hint for older
clients and is not what picks a viewer. `viewerRouteFor` in `lib/router.dart` sends Markdown to `/markdown/…`, source
and plain text to `/code/…`, 3D models to `/model/…`, Word-like documents to `/document/…`, PowerPoint files to
`/presentation/…`, and Excel workbooks to `/workbook/…`. `.qdoc`, `.qsheet`, and `.qslide` open their editors. `csv`,
`generic`, and `.odp` use the details page at `/view/…`. A CSV is offered a conversion before that page when you tap it
in Files.

**Books and PDFs.** `FileKind.epub` (which covers Kindle and FictionBook files) and `FileKind.cbz` (every comic format)
go to `/read/…`, and `.m4b` to `/listen/…`. A PDF stays at `/view/…`. See [Books](/docs/books#nerd-notes).

**Document viewer.** `documentViewerExtensions` in `lib/utils/document_viewer_files.dart` is `.docx`, `.docm`,
`.odt`, and `.rtf`. All four map to `FileKind.docx`. `DocumentViewerPage` reads
`GET /api/v0/previews/document?filePath=`, which streams the document as NDJSON, one block per line: a `meta` line,
then headings, paragraphs, list items, tables, images, page breaks, and omitted markers, then an `end` line with
counts, warnings, and `truncated` when a limit stopped it early. A stream with no `end` line was cut off by a server
error. Pictures come from `GET /api/v0/previews/part`. Nothing in the document is executed or fetched. **Open as
Quark doc** calls `POST /api/v0/files/convert/document?filePath=`, which writes the `.qdoc` and answers with its
`path` and any `warnings`, such as `1 table flattened to text`. A `.qdoc` of that name already there is a 409 unless
`overwrite` is asked for.

**Presentation and workbook viewers.** `GET /api/v0/previews/slides` and `GET /api/v0/previews/sheet` convert the file
to `.qslide` or `.qsheet` JSON and store nothing. **Open as Quark slides** calls `POST /api/v0/files/import/pptx`, and
**Open as Quark sheet** calls `POST /api/v0/files/convert/xlsx`. Both buttons are hidden when the account doesn't have
Slides or Sheets.

**Document properties.** `GET /api/v0/previews/properties?filePath=` reads only the file's metadata entry, for the
extensions in `lib/utils/document_properties_files.dart`. The viewers replace the saved counts with their own, and the
sheet then says "Counts from this preview." Markdown counts are worked out in the app, with no request.

**No viewer yet.** The Quark has no reader for the contents of `.ods`, `.odp`, `.doc`, `.xls`, or `.ppt`. An `.odp` is
classed as a presentation, but `/previews/slides` doesn't accept it, so it opens the details page with its properties.

**Slides.** Migration `035_drop_slides_feature_flag` removed the old admin switch. `.qslide` always opens in the editor.

**Markdown.** Alerts are GitHub's `AlertBlockSyntax`, rendered by `MarkdownAlert` in
`packages/quark_widgets`. The five kinds are NOTE, TIP, IMPORTANT, WARNING, and CAUTION. Raw HTML is shown as text.
`MarkdownViewerImage` loads a Quark-relative image immediately. A remote URL, including one whose path ends in
`.svg`, waits for **Load remote image**. SVG is drawn with `flutter_svg` after `svgWithViewport`. Scripts in the SVG
do not run, and the SVG's own external references are not fetched. An SVG whose URL has no `.svg` suffix shows its
alt text.

**Mermaid.** Mermaid ships inside the app under `assets/mermaid/` and is never loaded from a CDN. A fenced `mermaid`
block is drawn in a sandboxed iframe on the web and a locked-down web view on phones, with Mermaid's
`securityLevel: "strict"` and a content security policy of `connect-src 'none'; img-src data:`. A block over 50,000
characters (`MarkdownViewerConfig.maxDiagramLength`) is not drawn, and one that draws nothing within 20 seconds
(`diagramTimeout`) falls back to its source. The desktop apps have no web view, so they show the block as code.

**3D.** `modelFormatForName` accepts `.stl`, `.obj`, `.ply`, `.gltf`, `.glb`, and `.3mf`.
`ModelViewerConfig` caps a model at 64 MB and 2,000,000 triangles, and gives up after 10 seconds. While a model
moves, the viewer draws at most 150,000 triangles. A `.gltf` may pull sibling files in the same folder. Those bytes
plus the file count toward the cap (`quarkModelResources`). A 3MF zip is read with random access. Only the model
parts it reaches are decompressed, and those decompressed bytes are held to the same cap
(`parseQuarkModel` in `packages/quark_widgets`). The stats strip is `model_viewer_stats.dart`, with the beds in
`models/quark_print_bed.dart` and the units in `models/quark_model_unit.dart`. A unit choice multiplies the numbers
only for the bed check. Thumbnails for `.stl`, `.obj`, and `.ply` are rendered by the app
(`lib/utils/client_thumbnail_config.dart`) and stored with `PUT /api/v0/thumbnails/<path>`, the same route an
app uses for a HEIC the Quark can't decode.

**Code viewer.** `CodeViewerConfig.pageBytes` is 256 KB.

**Pictures.** `rawImageExtensions` in `file_kind.dart` mirrors the server's RAW list: `.raw`, `.cr2`, `.cr3`, `.nef`,
`.nrw`, `.arw`, `.srf`, `.sr2`, `.orf`, `.rw2`, `.pef`, `.dng`, `.raf`, `.rwl`, `.x3f`, `.3fr`, `.iiq`, `.erf`,
`.mrw`, `.srw`, `.kdc`, `.dcr`, and `.mos`. `serverConvertedImageExtensions` (TIFF, BMP, AVIF, JPEG XL, and every RAW)
are asked for with `?format=jpeg`. A RAW is served from the JPEG preview embedded in it. `heicImageExtensions` are shown
from the screen-sized preview the Quark makes with libheif, `GET /api/v0/thumbnails/<path>?size=preview`. It is a 404 with
`"clientRender": true` when the Quark can't decode the file and no app has uploaded one. `format=jpeg` on a HEIC returns
the HEIC. A JPEG XL is decoded up to 24 megapixels and 64 MiB. HEIC, JPEG XL, and HDR were checked against quark v0.72.0.
G-code (`.gcode`, `.gco`, `.g`) opens `/gcode/…`.
`thumbnailImageExtensions` are the ones that get a file-list thumbnail. Stepping through a folder is
`FileKind.image` only, so SVG does not step.

**Video.** Keys are handled in `lib/widgets/video_viewer/video_surface_with_controls.dart` (`_handleKey`, a
10-second `_skip`). The `/api/v0/videos/*` routes answer 422 with a `reason` of `unsupported_format`, `damaged`,
`fragmented`, or `cannot_trim`, which the app turns into the sentences in `lib/utils/error_text.dart`. Resume and
watched state are `GET` and `PUT /api/v0/playback`, and `PUT /api/v0/playback/watched`. Each entry of
`GET /api/v0/videos/transcode/formats` may carry `drops`, `dropWarning`, and `keptSummary`, which name what that
container would lose: subtitles, extra audio or video tracks, chapters, timecode, rotation, or file details. Checked
against quark v0.72.0.

**Audio.** The waveform is at most 1024 peaks, measured by the app and stored with
`PUT /api/v0/thumbnails/<path>`, then read with `?size=peaks`. The Quark decodes no audio. A WAV is measured up to
200 MiB, and an `.m4a` or `.opus` up to 32 MiB (15 minutes in a browser) with the device's own decoder. The Linux app
measures WAV only. Someone who can't write the file sees a waveform but doesn't store one. **Trim…** queues the same
`POST /api/v0/videos/trim` job as a video. `.m4a`, `.m4b`, and `.wav` keep their extension, and a WAV is cut by its
samples. Checked against quark v0.72.0.
