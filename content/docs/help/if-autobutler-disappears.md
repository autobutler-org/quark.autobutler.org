---
title: If AutoButler Disappears
description: What keeps working on your Quark, and what stops, if the company that makes it goes away
navigation:
  title: If AutoButler Disappears
  order: 5
---

# If AutoButler Disappears

We are AutoButler, the company that makes Quark. Companies close, and people who bought home storage from other
companies have lost features, or their backups, when that happened. This page says plainly what your Quark would still
do without us, and what it would not.

The short version: your files are on a drive in your house, in a form any computer can read. At home, Quark does not
need us to work. Remote access is the one feature that does.

## What keeps working

- **Your files.** They sit on your drive as ordinary files in ordinary folders. Nothing we run holds a copy, so nothing
  we shut down can take them away.
- **Quark at home.** On your own WiFi, Quark does not need the internet. Signing in, files, photos, documents, chat and
  the vault all run on the box in your house.
- **Your backups.** A backup goes to a drive you own and plug in. We never hold it.
- **The software.** Quark is open source. The code is public and the license lets anyone keep using it, fixing it and
  sharing it.

## What depends on us

- **Remote access.** Reaching your Quark away from home goes through a coordination server that we run. Your files do
  not pass through it or get stored on it, but your phone needs it to find the way back to your Quark. If that server
  stopped, remote access would stop. Quark at home would carry on. We have not yet decided what we commit to here, so
  this page does not make a promise. It will say so when we have one.
- **New versions.** Updates to Quark come from us. Without us there would be no new ones, unless someone else picked up
  the public code. The version you have keeps running.
- **The phone apps.** We publish the iPhone and Android apps. If we stopped, a web browser on your home WiFi would
  still open Quark.
- **Help from a person.** Questions and bug reports come to us today.

## How to use it

You can make sure of all this now, while everything works.

1. Make a backup onto a second drive, and keep that drive away from your Quark. See
   [Storage and Backups](/docs/system/storage-and-backups).
2. If you keep passwords in **Vault**, open it and use **Export** now and then. The export is a normal file anyone can
   read, so store it somewhere safe.
3. Learn where your files are. If they are on a drive you plugged in, you can unplug that drive, plug it into a
   computer and open the files there.
4. Print a household sheet from **Settings → People**, so your family can find your Quark and its backup drives without
   you or us. It has no passwords on it. See [Print a household sheet](/docs/users#print-a-household-sheet).

## Getting your files out without Quark

Files on a drive you plugged in are the simplest case. Eject the drive, plug it into a laptop, and look inside the
folder Quark made on it. Your folders and files are there with their own names.

Files on Quark's built-in storage are inside the box. Download them in a browser while the Quark is running. A backup
drive holds them too, but it is locked. It opens with the 16 words of your [Backup Key](/docs/system/storage-and-backups#write-down-your-backup-key),
on a new Quark or with a free program called restic.

A few things are not plain files. Chat messages, vault items, photo albums and favorites live in Quark's own records.
A backup includes them, in a form made for Quark to read, not for opening by hand. A vault **Export** is the
exception: it is a normal file. Your photos and documents themselves are always plain files.

## Related

- [How It Works](/docs/start/how-it-works): why the files live on the drive, not in the box
- [Storage and Backups](/docs/system/storage-and-backups): drives, and making a second copy
- [Remote Access](/docs/settings/remote-access): what remote access sends outside your home
- [Security Guide](/docs/help/security-guide): what Quark contacts on the internet

## Nerd Notes

- Quark is published at [github.com/autobutler-org/quark](https://github.com/autobutler-org/quark) under the MIT No
  Attribution license ([`LICENSE`](https://github.com/autobutler-org/quark/blob/main/LICENSE)). The repository, its
  releases and its container image are hosted by GitHub. A clone or a fork is a full copy of the source.
- On a plugged-in drive, your files are under `quark/data/files/`. Quark reads and writes exFAT, FAT and NTFS drives,
  which Windows, macOS and Linux can open.
- Opening Quark does not need a version check. A Quark device contacts our release server only for an update check, which
  an admin turns on or starts by hand. If that server were gone, the check would fail and Quark would keep running. The
  [Security Guide](/docs/help/security-guide#nerd-notes) lists outbound contact that still happens when you choose a
  feature that needs it.
- Remote access uses AutoButler's provisioning and coordination service, and can use third-party relay servers when a
  direct connection is not possible. [Remote Access](/docs/settings/remote-access#nerd-notes) has the details.
- You can run Quark on hardware of your own. See [Self-Hosting](/docs/nerd-notes/self-hosting).
