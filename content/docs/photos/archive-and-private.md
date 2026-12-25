---
title: Archive and Private
description: Take photos out of your everyday library without deleting them, and what Private does and does not hide
navigation:
  title: Archive and Private
  order: 3
---

# Archive and Private

Some photos are worth keeping but not worth scrolling past every day. Quark gives you two ways to take them out of your
library without deleting anything:

- **Archive** is for clutter, such as receipts and old screenshots.
- **Private** is for photos you don't want popping up while someone looks over your shoulder. You type your password to
  see them.

Both change only what **you** see. **Neither one hides a photo from other people on your Quark.** If they could open it
before, they still can. See [What Private does not do](#what-private-does-not-do).

## How to use it

1. Open a photo, open **More options**, and choose **Archive** or **Move to private**. For several at once, tap
   **Select**, pick them, and use the same buttons in the selection bar. On a phone they may be under **More**.
2. Quark says what will happen. Confirm to go ahead.
3. To see them again, open the library sidebar and tap **Archive** or **Private**. On a phone, tap the **Library** chip
   first.

## How they differ

| Where you look              | Archived photo | Private photo |
| --------------------------- | -------------- | ------------- |
| Your library and its search | Gone           | Gone          |
| Your albums                 | Still there    | Gone          |
| A slideshow of an album     | Still there    | Gone          |
| The file's name in Files    | Still there    | Still there   |

You see a private photo again in the **Private** view, after you enter your password.

To take an archived photo out of an album too, remove it from that album.

## Opening your private photos

1. Open the library sidebar and tap **Private**.
2. Enter the password you sign in with, and tap **Unlock**.
3. When you are done, tap **Lock**.

They also lock when you leave the **Private** view, and by themselves after 10 minutes. The app then clears the copies
it kept of them on that device.

## Putting photos back

- In **Archive**, open a photo and choose **Unarchive** under **More options**.
- In **Private**, unlock first, then choose **Remove from private**.

Both also work on a selection. The photos go back to your library, and to the albums they were in.

## What Private does not do

Private is a curtain, not a safe.

- **It does not hide photos from other people.** An admin, or anyone who can open the folder the photo is in, sees it as
  before. A photo in the shared library still shows for everyone in it.
- **It does not encrypt the photo.** The file stays where it was on the drive.
- **It does not hide the file's name.** The name still shows in your own Files. The picture won't open there until you
  unlock.
- **It does not reach outside Quark.** The original in Apple Photos or your phone's gallery is still there.

Links that open without an account do leave private photos out. See
[Sharing without an account](/docs/users#sharing-without-an-account).

If a photo must stay secret from everyone else in the house, don't keep it on a Quark you share. The
[Vault](/docs/vault) is encrypted, and an admin can't open it, but it holds logins and notes, not photos.

## If something goes wrong

- **A photo is missing from my library.** Look in **Archive**, then in **Private**.
- **"That password isn't right."** Use the password you sign in to Quark with. There is no separate one for photos.
- **"Your private photos are locked."** The 10 minutes ran out. Enter your password and try again.
- **Someone else can still see it.** That is how it works. Change who can open the folder instead. See
  [Users](/docs/users).

## Related

- [Photos](/docs/photos): browsing, albums, and the shared library
- [Phone Backup](/docs/photos/phone-backup): copying your phone's photos to your Quark
- [Vault](/docs/vault): an encrypted place for logins and notes
- [Users](/docs/users): who can open which folder
- [Security Guide](/docs/help/security-guide): keeping your Quark safe

## Nerd Notes

Read from the quark `v0.74.0` source and its `docs/`.

**Marks.** Each mark is a row for one account, one photo, and one mark in the `photo_visibility` table. The file is never
touched. A photo with both marks shows only in Private, and stays archived when the private mark comes off. Marks follow
a photo when it moves, goes to the trash, or is restored, and a backup carries them.

**Unlocking.** `POST /api/v0/photos/private/unlock` checks the sign-in key again and opens the collection for that one
session, for 10 minutes. `POST /api/v0/photos/private/lock` closes it early. Wrong tries count toward the sign-in rate
limit. Open sessions live in memory, so a restart locks them all. HTTP Basic has no session and can't unlock. Until then
the photo, its thumbnail, and its download answer 404 to that account.

**Listing.** `GET /api/v0/photos?collection=archived` and `?collection=private`. `POST /api/v0/photos/visibility` sets or
clears a mark. See [Photos](/docs/photos#nerd-notes) for the other photo routes.
