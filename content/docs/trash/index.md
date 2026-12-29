---
title: Trash
description: How long deleted things stay in Trash, how to restore or delete them for good, and who sees what
navigation:
  title: Trash
  order: 1
---

# Trash

Deleting from Files asks **Move to Trash?** and moves the item there. The app drawer has no Trash row. Files and
Photos lead to Trash instead.

![Quark's Trash page listing deleted files with their original folder paths, 30-day countdowns, drive badges, and
actions to restore or empty trash.](/assets/docs/trash-overview.webp){width="1600" height="1000"}

## How to use it

1. In **Files**, tap the **Trash** shortcut beside **My files** and **Groups**. In **Photos**, tap **Trash** on the
   library bar, or under **Tools** on a phone.
2. Find what you deleted. The newest deletions are at the top. Each row says where it came from, such as "From
   /Documents", and how many days it has left.
3. Open the row's menu and choose **Restore** to put it back, or **Delete permanently** to remove it now.

## How long things stay

Thirty days. Quark checks every hour and deletes anything older than that for good. Each row shows how many days it has
left.

## Trash still uses space

Each drive keeps its own trash, on that drive. Something in Trash still takes up room until it is gone for good. If you
deleted things to make room and the drive is still full, open Trash and choose **Delete permanently** on what you don't
need, or **Empty trash**.

## Restoring and deleting

- **Restore** puts an item back where it was. If something new now sits there, move or rename it first. Restore never
  overwrites.
- **Delete permanently** removes it now, after you confirm.
- **Empty trash** clears everything shown, after you confirm. It sits at the top level of Trash only, and is grayed out
  when Trash is empty.

To act on several things at once, tap **Select** in the top bar, pick items or **Select all**, then restore or delete
them together. A message tells you how many were done.

You can open a trashed folder to look through it. Restoring one file from inside it brings back just that file, and
recreates the folders it was in if they are gone. The rest stays in Trash. Files in Trash don't open or preview.

## More than one drive

With more than one drive, device chips at the top of Trash pick which drives' trash you see. **Empty trash** only
empties the drives shown.

## What ends up in Trash

- Deletes from Files, one at a time or with **Delete selected**
- Documents, spreadsheets, and slideshows you delete with **Delete** on their row in [Docs](/docs/docs),
  [Sheets](/docs/sheets), or [Slides](/docs/slides)
- Photos you delete in [Photos](/docs/photos), including copies cleared out with **Duplicates**

Photos has its own window onto the same Trash. **Recently deleted** there shows the trashed photos as pictures, with
**Restore** and **Delete forever**. It is the same Trash, not a second one: a photo restored or removed in one place
is restored or removed in the other.

## Who sees what

An admin sees everything in Trash. Anyone else sees what they deleted, plus things deleted from folders they can still
open. If a shared folder stops being shared with you, its deleted items leave your Trash too.

**Empty trash** clears only what you could delete one at a time: what you deleted, and things deleted from folders you
can edit. An admin's **Empty trash** clears everything shown.

Trash updates live: delete something on your laptop and it shows up in Trash on your phone.

## If something goes wrong

- **Restore says "Something is already at that location. Move or rename it, then restore again."** A new file or
  folder now sits where the old one was. Move or rename the new one in Files, then restore again. Nothing was
  overwritten.
- **The drive is still full after deleting.** Things in Trash still take up room. Use **Delete permanently** or
  **Empty trash**.
- **A deleted file isn't in Trash.** It may be past its 30 days, or on a drive whose chip is switched off at the top
  of Trash. If you are not an admin, you only see what you deleted or what came from folders you can still open.

## Related

- [Files](/docs/files): deleting, moving, and version history
- [Photos](/docs/photos): **Recently deleted** and **Duplicates**
- [Storage and backups](/docs/system/storage-and-backups): how much room each drive has left

## Nerd Notes

Checked against quark v0.70.0. Every route takes the drive's `serial`, empty for internal storage. The drawer order
is in quark's `docs/user-journeys/navigation.md`.

| Route                        | What it does                                                              |
| ---------------------------- | ------------------------------------------------------------------------- |
| `GET /api/v1/trash`          | Lists a drive's trashed items, most recently trashed first                |
| `GET /api/v1/trash/contents` | Lists a trashed folder, or a folder inside one (`trashName`, `path`)      |
| `GET /api/v1/trash/photos`   | Lists the images in a drive's trash, for Photos' **Recently deleted**     |
| `POST /api/v1/trash/restore` | Moves items back where they came from. An occupied destination is refused |
| `POST /api/v1/trash/delete`  | Deletes the named items for good                                          |
| `POST /api/v1/trash/empty`   | Deletes everything the caller may delete in a drive's trash               |

- Retention is 30 days, and the sweep that removes expired items runs hourly.
- Each drive keeps its trash on that drive, so a trashed file still counts toward that drive's used space.
- A non-admin sees an item they trashed themselves, or one from a place they can read. The check runs on every
  listing, so a sharing change shows at once.
- The page refreshes on the `trash_changed` and `access_changed` events from `/api/v1/events`. `trash_changed` also
  fires when the hourly sweep removes something.
