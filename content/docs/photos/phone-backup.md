---
title: Phone Backup
description: Copy the photos and videos on your iPhone or Android phone to your Quark, and check that they got there
navigation:
  title: Phone Backup
  order: 2
---

# Phone Backup

Phone backup copies the photos and videos on your phone to your Quark, and keeps copying new ones as you take them. It
is in the iPhone and Android apps. It is off until you turn it on, on each phone.

It only copies. Nothing leaves your phone unless you ask Quark to free up space, and deleting a photo on your phone
does not delete the copy on your Quark.

## How to use it

1. Open the Quark app on your phone, at home, and sign in.
2. Go to **Settings → This device** and find **Phone backup**.
3. Turn on **Back up this phone**. When the phone asks, allow access to all your photos.
4. If you are an admin and Quark asks for a drive, pick where the copies should go.
5. Check **Phone name**. It is the name of this phone's folder on your Quark.
6. Leave the app open on WiFi and plugged in while the first backup runs. A big library takes a while.

The line at the top of **Photos** shows how it is going, such as **Backing up 120 of 3,400**. When it is done, the line
says **Backed up just now**.

## What gets copied

- Every photo and video the phone lets Quark see, screenshots included. They are the originals, with their date and
  location still in them.
- A Live Photo arrives as its picture and its short clip.
- A photo your Quark already has is not copied again.
- If you edit a photo on your phone, the new version is copied beside the old one.
- Photos in the iPhone's Hidden album are not copied.
- With Optimize Storage on, an iPhone photo that is only in iCloud is downloaded automatically after the photos already
  on the phone finish uploading (since v0.75.0). The status line says **Getting N photos from iCloud**, **Wi-Fi only**
  still applies, and Quark deletes the temporary copy after it uploads. If downloading would leave the phone with less
  than 512 MB free, Quark stops and counts the rest as **waiting on iCloud**.

If you allowed only some photos, only those are backed up. Tap **Change which photos** to add more.

The copies show up in [Photos](/docs/photos) like any other picture. In [Files](/docs/files) they sit in a folder
called **Phone backup**, sorted by phone, year, and month.

## Choosing when it runs

- **Wi-Fi only** is on to start with. Turn it off to use mobile data too.
- **Only while charging** is off to start with. It holds back the backups that run while Quark is closed. Opening Quark
  still backs up right away.

Opening Quark always starts a backup. With the app closed, the phone decides:

- **iPhone** usually lets it run while the phone is charging on WiFi, such as overnight. Background App Refresh has to
  be allowed for Quark in the phone's own settings.
- **Android** runs it about every hour, and soon after you take a photo. A long run shows a notification that counts
  up. Android may wait to save the battery.

Away from home, open the app to back up over [remote access](/docs/settings/remote-access). An Android phone can't
reach your Quark from away while the app is closed, and an iPhone can't finish a large video that way. They carry on
when you open Quark or get home.

## Backing up to the shared library

If your household has a [shared library](/docs/photos#the-shared-library), the section has one more switch: **Add new
photos from this phone to the shared library**. It is off until you turn it on.

With it on, everyone in the library sees every new photo from this phone, screenshots included. Photos you already
backed up stay where they are. The copies go to the Quark's built-in storage, whatever drive you picked.

## Checking that your photos are safe

On your phone, tap the backup line in **Photos**, or go to **Settings → This device → Backup status**. You see:

- when the last backup finished
- how many photos and videos are on your Quark, and how many are left
- the date of the newest photo that is safely there
- anything that failed, with the reason, and **Retry** or **Retry all**

Tap **not on the Quark yet** to see the photos themselves. **Back up now** sends everything on that list, and that
includes photos marked **Deleted on Quark**. The automatic backup leaves those alone.

If a phone goes 7 days without finishing a backup, this screen warns you.

To see all your phones in one place, open **Photos** in any app or browser and choose **Backup** (**Backup check**
under **Tools** on a phone).

## Freeing up space on your phone

Once your photos are on your Quark, you can remove them from the phone.

**After this, your Quark may hold the only copy.** Set up a [backup drive](/docs/system/storage-and-backups) first, so
there is always a second one.

1. Go to **Settings → This device** and tap **Free up space on this phone**.
2. Keep **Older than 30 days**, or choose **Everything backed up**.
3. Favorites stay on the phone unless you turn on **Include favorites**.
4. Tap **Delete from this phone**, then say yes when the phone asks.

Quark offers only photos it backed up from this phone that haven't changed since. It checks that each one is still on
your Quark right before it asks the phone to delete. If it can't check, nothing is deleted.

The phone keeps the photos in its trash, called Recently Deleted on an iPhone, for 30 days. You can get them back from
there. The space comes back when they leave the trash.

**If you use iCloud Photos, deleting them here deletes them from iCloud too**, so they leave your other Apple devices.
On Android this needs Android 11 or later.

## Putting photos back on a phone

This works on a new phone too. Sign in to the Quark app on it first.

1. In **Files**, find the **Phone backup** folder in your home folder. For one phone, or one year, open it and find the
   folder inside.
2. Open that folder's menu and choose **Restore to this phone**.
3. Keep the app open until it finishes.

Each photo goes into Apple Photos or the Android gallery with its original date. Photos the phone already has are
skipped when Quark can tell. If you stop partway, start it again to carry on. To bring back only a few, see
[Downloading and saving to a phone](/docs/photos#downloading-and-saving-to-a-phone).

## Turning it off

Turn off **Back up this phone**. Signing out stops backups too. Everything already on your Quark stays there.

The settings belong to this phone and this account. If someone else signs in on the same phone, backup starts off for
them.

## If something goes wrong

- **There is no Phone backup in Settings.** It is only in the iPhone and Android apps, and only once you are signed in.
- **Phone backup is waiting for Wi-Fi.** Join WiFi, or turn off **Wi-Fi only**.
- **Phone backup can't see your photos.** Allow photo access for Quark in the phone's own settings.
- **Phone backup is waiting for its storage device.** The drive you picked is unplugged or turned off. Plug it back in,
  or tap **Storage device** and pick another.
- **Phone backup will carry on when your Quark is back in reach.** The phone lost its connection to your Quark. The next
  run picks up where this one stopped.
- **Nothing happens while the app is closed.** The phone decides when apps may run. Open Quark now and then to catch up.
- **A few photos won't copy.** Open **Backup status** to read why, then tap **Retry**.

## Related

- [Photos](/docs/photos): browsing, albums, and the shared library
- [Archive and Private](/docs/photos/archive-and-private): taking photos out of your everyday library
- [Storage and Backups](/docs/system/storage-and-backups): keeping a second copy of what is on your Quark
- [Remote Access](/docs/settings/remote-access): reaching your Quark away from home
- [Settings](/docs/settings#this-device): the other settings kept on this device

## Nerd Notes

Read from the quark `v0.76.0` source and its `docs/user-journeys/`. Not tested on a phone for this page.

**Where files go.** `Phone backup/<phone name>/<year>/<month>/<original name>` in the account's home, or in the shared
library with that switch on. An account that is not an admin always backs up to built-in storage. A name that is taken
gets `_(1)`, never an overwrite, unless the bytes match, in which case nothing is sent. Names a USB drive can't hold are
cleaned: `: * ? " < > | \` become `_`. The file's modified date is set to the capture date.

**Uploads.** At most two at a time, in resumable sessions. Each carries its SHA-256 and counts as backed up only once
the Quark has verified it. A mismatch is sent once more, then reported as failed. On iOS (since v0.75.0), with Quark
open, ordinary photos of 512 KiB or more (`openHandOffMinBytes`) are handed to the system's uploader so they finish
after you leave the app; a background wake hands over files of 32 MiB or more (`handOffMinBytes`), which can't use the
in-app remote access proxy.

**Matching.** Free up space and the status screens match on SHA-256, never on name or date. Restore uses the backup's
own record on the phone that made it. On any other phone it compares capture time and size in bytes.

**Endpoints.** All under `/api/v1`.

| Method and path                            | What it does                                               |
| ------------------------------------------ | ---------------------------------------------------------- |
| `POST /photos/known-hashes`                | Which of up to 1000 SHA-256 hashes the Quark already has   |
| `GET /photos/backup-devices`               | The account's phones and the last status each one reported |
| `PUT`/`DELETE /photos/backup-devices/{id}` | Reports a phone's counts, or takes it off the list         |
| `POST /photos/backup-devices/{id}/uploads` | Records which files came from that phone                   |
| `PUT /files/modified-time`                 | Sets a backed-up file's date to the day it was taken       |
