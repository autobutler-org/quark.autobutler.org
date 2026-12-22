---
title: Books
description: Every PDF and EPUB on your Quark, in one list, whatever folder it's in
navigation:
  title: Books
  order: 1
---

# Books

Books gathers every PDF and EPUB on your Quark into one list. Manuals, recipes, school papers, e-books: you don't have
to remember which folder you put them in, or which drive. If it's a PDF or an EPUB and you can open it, it's here.

There is nothing to set up. Add a PDF or EPUB anywhere in Files, and it shows up in Books.

## How to use it

1. Open the app menu and tap **Books**.
2. Find the book you want. Each row shows its name, and under it the folder it's in and its size. When your books
   are on more than one drive, the line also starts with the drive's name, such as "Built-in storage".
3. Tap the book to open it.
4. When you're done, tap the back button. You land back in Books.

A book you add, move, delete, or restore in Files shows up here on its own. The refresh button at the top fetches
the list again if you ever need it.

![The Books page, listing three EPUB books. Each row
shows the book's name, the folder it is in and its size.](/assets/docs/books-overview.webp){width="1600" height="1013"}

## What opens how

- **A PDF** opens in the PDF viewer, where you can scroll, zoom and download it.
- **An EPUB** opens a details page with **Download**. Quark has no e-book reader of its own yet, so read it in the
  e-book app you already use. In the phone apps, **Open with…** sends it straight there.

## Adding books

Books lists what's already in Files, so add books the way you add any file:

1. Open **Files**.
2. Go to any folder you like, or make a new one called "Books".
3. Tap **Upload** and pick your PDF or EPUB files.

They appear in Books right away, even if it is already open.

## Limits

- Books on every drive are listed: the built-in drive and each attached USB drive. A book on a USB drive opens from
  that drive, so it leaves the list while the drive is unplugged.
- You only see books you're allowed to open. A book in someone else's private folder stays out of your list.
- Books lists PDF and EPUB files. Other e-book formats, such as MOBI, aren't included.

## If something goes wrong

- **"No books yet."** There are no PDF or EPUB files you can open on any drive. Upload one in Files, then come back.
- **"Couldn't load your books."** Tap **Retry**. If it keeps happening, check that your Quark is switched on and
  connected.
- **A book I added isn't there.** Tap the refresh button. If it's still missing, check that the file ends in `.pdf`
  or `.epub`, that its drive is plugged in and switched on, and that you are allowed to open its folder.

## Related

- [File types](/docs/files/file-types): which files open inside Quark, PDFs included
- [Files](/docs/files): uploading, finding and sharing files

## Nerd Notes

Checked against quark v0.70.0. Books still lists PDF and EPUB files only.

Books has one endpoint: `GET /api/v0/books`, with the usual bearer token. It walks the file tree of every managed
drive for `.pdf` and `.epub` files and returns an array of:

| Field          | What it is                                             |
| -------------- | ------------------------------------------------------ |
| `relPath`      | The path under that drive's files root                 |
| `fileName`     | The file's name                                        |
| `size`         | Size in bytes                                          |
| `type`         | The file type Quark detects from the extension         |
| `mtime`        | Last modified time                                     |
| `deviceSerial` | The drive the book is on. Empty for the internal drive |

- The walk covers the internal drive and every attached drive. The Trash and Quark's internal folders are skipped.
  An unreadable folder is skipped rather than failing the list.
- Each result is checked against the caller's read access, per drive and path. A read grant on one drive doesn't
  reveal the same path on another. A file the caller can't read is left out, not flagged.
- A book opens at its `/view/<path>` URL with `?from=/books`, plus `?serial=` when it is on an attached drive, so
  closing the viewer returns to Books. Opened without `from`, from Files or a pasted link, the viewer closes into the
  book's folder.
- Nothing is indexed or cached. The list is built fresh on every request. The page fetches it again after an upload,
  move, delete, or restore anywhere in Files, even with auto-refresh off.
- The drive name in a row's subtitle comes from the app (`BooksController`): "Built-in storage", the USB drive's
  name, or "USB drive" when it has none. It is shown only when the list spans more than one drive.
