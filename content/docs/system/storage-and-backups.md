---
title: Storage and Backups
description: See your drives and how healthy they are, back everything up onto a second drive, and get files back
navigation:
  title: Storage and Backups
  order: 2
---

# Storage and Backups

Quark keeps your files on drives you can hold in your hand. **Settings → Storage and backups** shows each drive, how
full it is, and how healthy it looks. It also tells you how well protected your files are.

A backup is a second copy of everything, on a separate drive. If the first drive fails, the copy is still there. This
page shows you how to make one, how to check it, and how to get files back from it.

## How to use it

**Storage and backups** is for admins. If you are not an admin, it isn't in your Settings list, and a link to it
says "Only an admin can open that page." Ask an admin in your household to look after the drives and the backups.

To see your drives:

1. Open **Settings** from the app menu.
2. Pick **Storage and backups**.

Only admins see the buttons that change things: **Mount**, **Set Role** and **Eject** on a drive, and on a backup
drive **Back up onto this drive**, **Schedule**, **Verify**, **Restore files**, **Restore vaults** and **Restore
chat**.

To back up your Quark (admins only):

1. Plug in the drive you want to back up onto.
2. On its card, choose **Set Role**, then **Backup drive**. Enter your username and password when asked.
3. Choose **Back up onto this drive** on the same card.
4. The **Back up onto this drive** window lists the drives it will copy. Leave them all checked, and choose **Start
   Backup**.

Backing up doesn't ask for a password. When it's done, choose **Eject** on the drive's card, unplug the drive, and
keep it somewhere else.

To have Quark do this for you from now on, see [Back up on a schedule](#back-up-on-a-schedule).

## What Storage and backups shows

The page starts with how protected your files are. A card for each drive follows.

### How protected your files are

![Settings, Storage and backups. A bar at the top reads Unprotected, Basic or Protected, and the Built-in storage card below it shows how full the drive is and a Not backed up tag.](/assets/docs/storage.webp)

A card at the top gives your files one of three levels:

- **Unprotected**: at least one drive that holds files has no recent backup. One broken drive could take them.
- **Basic**: every drive that holds files has a recent copy on one backup drive.
- **Protected**: every drive that holds files has a recent copy on two different backup drives.

The level is that of your least protected drive. A backup counts as recent for 30 days. After that, the level drops
until you back up again. A copy doesn't count while it sits on a backup drive that reads **Replace soon**, or when it
is on the same physical disk as the files it copies.

The card also suggests one next step:

- **Assign the backup role** opens **Set Role** on a drive that could become your backup drive.
- **Back up now** starts a backup onto every backup drive that is plugged in, without asking anything.
- **Keep one backup drive somewhere else** appears once you have two backup drives. Tap **Why two backup drives?** to
  see what a fire, a theft or a failed drive does to one copy compared with three.

### Each drive's card

Every drive gets a card with:

- its name, and whether it is **Inside your Quark** or a **Plugged-in drive**
- how full it is, and what kind of files fill it
- its role, if it has one
- its health

A drive that holds your files also shows a small label with its own backup state: **Not backed up**, **Backed up**
with a date and the backup drive's name, or **Protected** with a date. Tap the label to see each copy, and the reason
when a copy doesn't count.

A backup drive's card says what it holds, such as "Holds copies of Built-in storage, Photos. Newest Nov 2.", or "No
copies yet." It also lists the backups on the drive. See [What a backup keeps](#what-a-backup-keeps).

If nothing is attached, the page says **No storage devices detected.**

### Drive health

Each drive shows one of four health words, with a short sentence that explains it:

- **Healthy**: nothing worrying.
- **Watch**: still working, but keep an eye on it. A drive that has run for a very long time, or that has started to
  work around worn spots, shows this.
- **Replace soon**: plan to move your files off this drive and buy a new one.
- **Unknown**: Quark couldn't read the drive's health. That isn't a sign the drive is fine, so treat it with care.

Tap **Show details** to see the readings behind the word, such as how many hours the drive has run and how warm it is.

Quark looks out for you here. If you try to store files or a backup on a **Replace soon** drive, it asks first. Choose
**Use this drive anyway** to go ahead, or **Cancel** to stop. Files already on the drive stay where they are either way.

## Drive roles

A role tells Quark what a drive is for. An admin sets it with **Set Role** on the drive's card, which opens **Set Device
Role**. Changing a role asks for your username and password.

- **Default Storage**: uploads and new folders go here without asking. Only one drive can have this role. If a
  plugged-in drive has it, the storage inside your Quark is also copied onto it as you go. That running copy is a
  mirror, not a backup, and it doesn't raise your protection level.
- **Backup drive**: your other drives are copied onto it when you back up. Keep it somewhere safe between backups.
- **Unassigned**: no special role.

The storage inside your Quark can have any of the three roles. Giving it **Default Storage** takes the role back from
a plugged-in drive.

You can make the storage inside your Quark the **Backup drive**. Your plugged-in drives are then backed up onto it.
Two things to know before you do:

- The files on the storage inside your Quark are not backed up anywhere by that backup. A backup never copies a drive
  onto itself.
- A backup drive is never copied onto another backup drive.

## Making a backup

A backup copies the files from your other drives onto the backup drive. You choose which drives in the **Back up onto
this drive** window. Each one has a checkbox, and they all start checked. Other backup drives are never listed and
never copied.

Your chat and every account's vault are copied too, still locked with the same encryption. A vault in the backup
stays locked under that account's password at the time of the backup, and its recovery phrase if it had one. Nobody
sets a separate backup password. Everyone's albums, favorites and personal settings are copied as well.

Accounts, groups and sharing are not in a backup. After a Quark is replaced, you create the accounts again by hand.

While the backup runs, the drive's card shows where it's at: "Preparing to back up onto Backup A", then "Scanning
Built-in storage, Photos", then "Copying Built-in storage onto Backup A · 42%" with a count of files. It ends with
"Backup completed successfully", or a message that says the backup failed and why.

The Quark does the work, not your phone or computer. You can close the app, and the backup keeps going. Only one backup
can run onto a drive at a time. While any backup runs, the other buttons on every drive's card are switched off.

A backup is also listed in **Settings → Jobs**, where you can **Cancel** it, or **Retry** one that failed.

### Back up on a schedule

Quark can start the backup for you:

1. On the backup drive's card, choose **Schedule**.
2. In **Back up on a schedule**, pick **Daily**, **Weekly** or **Monthly**. **Off** turns the schedule off.
3. Uncheck any drive you want left out, then choose **Save**.

The card then says how often the drive backs up, such as "Backs up weekly." If a backup is already due, it starts
straight away.

A schedule only runs while the backup drive is plugged in. A drive you keep somewhere else waits. Plug it back in,
and an overdue backup starts within moments.

Quark never runs a scheduled backup onto a **Replace soon** drive. Start that one yourself from its card, where Quark
asks you to confirm first.

Without a schedule, backups only happen when you start one. Choose **Back up onto this drive**, or **Back up now**
on the protection card, from time to time. On most drives, later backups only store what is new or changed, so they
are quicker than the first.

Quark reminds admins with the bell at the top of the app. **Back up this Quark** appears while no backup drive holds a
backup. **Your backup is out of date** appears once the newest one is 30 days old. An admin can turn either reminder
off in **Settings → General**. The reminders only appear in the app.

### Keep a copy somewhere else

A backup drive that sits next to your Quark can be lost along with it in a fire, a flood or a break-in. Plug in, back
up, eject, unplug, and keep the drive somewhere else, such as at a relative's house. The [Security
Guide](/docs/help/security-guide) explains the 3-2-1 rule this is part of.

## What a backup keeps

Every backup is its own dated copy. **Storage and backups** lists each one by the day and time it started, such as
**2026-11-08 07.10**. A backup holds the files from each drive you chose, plus Quark's own records: accounts'
albums, the vault, and chat, stored as Quark keeps them.

A backup never changes an older backup. If you delete or rename a file on Quark, older backups still hold it as it
was. That helps when you need something you deleted months ago.

Files that haven't changed since the last backup are not stored a second time, so later backups take less room.

The copy on the backup drive is not a folder of ordinary files you can open on a laptop. Use **Restore files** in
Quark to get files back. See [Getting files back](#getting-files-back).

### Old backups and making room

The backup drive's card has a line such as "2 backups · newest Nov 2". Tap it to list the backups, newest first, each
with its time, its size, and the drives it holds.

When the drive is short of space, the next backup deletes the oldest backups first, one at a time, until it has room.
It never deletes the newest one. If there still isn't room, the backup stops before copying anything and says "Not
enough space on Backup A for this backup: delete old backups or use a bigger drive."

To delete a backup yourself:

1. Open the list of backups on the drive's card.
2. Choose **Delete backup** on the one you want gone.
3. Read **Delete this backup?**, then choose **Delete**.

A deleted backup is gone for good. It doesn't go to Trash. Because backups share unchanged files, deleting one may
free less space than its size. Deleting your only recent backup lowers your protection level.

### Backups made by an older Quark

Older versions of Quark kept backups as ordinary folders on the backup drive: either one folder called **internal**
and one folder per drive, or a dated folder under **backups**. This version keeps new backups in its own store on
that drive. Quark no longer reads the old folders for **Verify** or the restore buttons, and they don't count toward
your protection level.

If your last backup was made that way, back up again. Once the new backup is there, you can delete the old folders
by hand, on a computer. Those old folders are still ordinary files.

## Checking a backup

### Quark checks on its own

Quark checks a backup drive soon after each backup, and again once a week, as long as the drive is plugged in. You don't
turn this on. The drive's card then says **Checked** with a date, or **Its backup failed a check on** with a date.

If a check fails, that copy stops counting toward your protection level, and admins see **A backup failed its check**
under the bell. Back up onto the drive again, or use another drive.

Everyone can see how the backups stand. Open the app menu and read the line under your Quark's name:

- **Two copies. Last checked Tuesday.** Your files have two good copies, and Quark has checked them.
- **One copy. Not checked yet.** There is a copy, but no check has run on it.
- **Only on this Quark.** No backup counts right now.

An admin can tap the line to open the storage screen.

### Check one yourself with Verify

**Verify** on a backup drive's card reads every file in the newest backup on that drive. It compares each one with
the list Quark wrote when that backup finished. You'll see a message such as "Verified the backup of Nov 8, 07.10:
1204 files OK.", or one that starts "Issues found" and says how many files are missing or corrupted.

Verify only checks. It doesn't fix or restore anything. On a backup drive with no backup yet, it tells you to back up
onto the drive first.

## Getting files back

A backup drive's card has buttons to restore files, chat, and albums and favorites. They are for admins, and they are
switched off while a backup is running.

Each restore window names the backup it reads, such as "From the backup of Nov 2, 09.00." That is the newest one. If
the drive holds more than one, pick another from the **Backup** menu.

### Restore files

1. Plug in the backup drive, and the drives the files came from.
2. On the backup drive's card, choose **Restore files**.
3. In **Restore files from this drive**, check which backup it names, then choose **Restore**.

Each drive's files go back onto that drive. A file that is already there is kept as it is, so nothing is overwritten.
Files you deleted since that backup come back.

If a drive the files came from is gone, tick **Put the files of a drive that is not attached on built-in storage**.
Its files then land in a folder on the storage inside your Quark. Leave the box clear, and those files stay on the
backup drive.

The restore runs as a job. Follow it in **Settings → Jobs**.

A backup made by this version is not a folder of ordinary files. Use **Restore files** on the backup drive's card.
A backup made by an older Quark may still be ordinary folders. See
[Backups made by an older Quark](#backups-made-by-an-older-quark).

### Restore chat

**Restore chat** brings the household's chat back from a backup.

1. Create each person's account first, under the same username they had. A backup does not carry accounts, and Quark
   matches people by username.
2. On the backup drive's card, choose **Restore chat**.
3. In **Restore chat from this drive**, enter your sign-in password and choose **Restore**.

Things to know:

- It only works on an empty chat. If chat already has messages or channels, Quark refuses and nothing changes. There
  is no merge.
- Afterwards, each person unlocks chat with the password they had when the backup was taken.
- If a username in the backup has no account here, that person's messages come back with no author.
- A Quark only restores a chat copy that it wrote itself, with the same version of Quark's backup format. A Quark set
  up fresh on new hardware refuses another Quark's chat copy.

### Restore albums and favorites

**Restore albums and favorites** brings back everyone's albums, favorites and personal settings, such as the theme.

1. Create each person's account first, under the same username they had.
2. Restore the files as well, with **Restore files**. An album only shows photos whose files are there.
3. On the backup drive's card, choose **Restore albums and favorites**.
4. In **Restore albums and favorites from this drive**, enter your sign-in password and choose **Restore**.

Things to know:

- It only works while nobody on this Quark has an album of their own or a favorite yet. Otherwise Quark refuses and
  nothing changes.
- Each person's settings are replaced by the ones in the backup.
- Photos on a drive that isn't plugged in show again once it is.
- It has the same limit as chat: a Quark only restores a copy that it wrote itself, with the same version of the
  backup format. After an update, a backup made before it may be refused. Back up again after you update.

### Before you reset your Quark

**Reset this Quark** is at the bottom of **Settings → Updates and maintenance**. It has an option called **Quark
data on attached drives**. It is off unless you turn it on. When it's on, the reset erases Quark's folder on every
drive plugged in at that moment, a backup drive included. Eject and unplug your backup drive before you reset.

## What Quark does with a plugged-in drive

Quark notices a drive when you plug it in and sets it up on its own. You don't need to press anything. If a
drive is listed but not ready, an admin can press **Mount** on its card to try again.

A camera card, or a camera plugged in so it looks like a drive, can be imported by an admin. The bell says **Camera
card connected**. Open **Settings → Storage and backups** and tap **Import photos** on the card. Quark copies the photos
and videos into a folder, skips any it already holds, and writes **Import summary.txt**. The card is not written to.
Tick **Eject the card when done** if you want it ejected when the import finishes.

The first time, Quark offers a folder named **Camera imports**. **Change folder** picks another. Inside it, the photos are
sorted into a folder for each year, and in that a folder for each day. A photo counts as already there when the picture
is the same, even if its name is different.

Most drives come formatted as exFAT, FAT32 or NTFS. Quark can use all three, including a drive that was formatted on
a Windows computer. It has no button to format or erase a drive.

Quark makes its own folder on the drive and works inside it. This has two effects worth knowing:

- **Files already on the drive don't show up in Quark.** Plug in a drive full of old photos, and Files shows it empty,
  because the photos are outside Quark's folder. To bring them in, upload or copy them into Quark.
- **On a computer, your files are easy to find.** Open the **quark** folder on the drive, then **data**, then
  **files**. They are ordinary files in ordinary folders.

### Ejecting a drive

Eject a plugged-in drive before you unplug it:

1. On the drive's card, choose **Eject**.
2. Read **Eject drive?**, then choose **Eject**.

Quark stops using the drive, and says it is safe to unplug. Its card then reads **Not mounted · safe to unplug**, with
a **Mount** button if you change your mind. The drive's files don't appear in Files until it is mounted again.

If the drive holds the **Default Storage** role, the window warns that new uploads will fail until it is mounted
again.

**Eject** is switched off while a backup runs. Wait for the backup to finish. If something is still using the drive's
files, Quark refuses and tells you. The storage inside your Quark has no **Eject** button.

### More than one drive in Files

Every file and folder in **Files** has a small colored tag naming the drive it is on. Each drive keeps its own color.
Hover over a tag, or press and hold it, to see the drive's name.

With more than one drive, the views menu in **Files** has a **Grouping** switch. **Unified** shows all your drives
together. **Per-device** lists each drive separately. **Filter devices**, in the same menu, picks which drives Files
shows.

Uploads and new folders go to the **Default Storage** drive without asking. Quark only asks which drive to use, in an
**Upload to device** window, when no default drive is connected, or when you pick **Choose device** yourself. The
[Files](/docs/files) page has the details.

## If something goes wrong

- **"I plugged in my drive and my old files aren't there."** Quark only shows its own folder on a drive. Your old files
  are still there, outside that folder. Upload or copy them in.
- **"My drive doesn't show up."** Wait a few seconds, then refresh **Storage and backups**. If the card is there but the
  drive isn't ready, an admin can press **Mount**. If there's no card at all, try another USB port or cable.
- **"Mount doesn't work."** Quark may have found nothing on the drive that it can read. Format the drive as exFAT on
  a computer, then plug it in again.
- **"The card says Quark can't reach this drive until it restarts."** The card has no **Mount** button when it says
  this. Use **Restart Quark** in **Settings → Updates and maintenance**. If you run Quark in a container yourself, see
  [Self-Hosting](/docs/nerd-notes/self-hosting).
- **"I don't see Storage and backups in Settings."** It is for admins only.
- **"I don't see Back up onto this drive."** It appears only on a drive with the **Backup drive** role.
- **"My protection level dropped."** Your last backup is probably more than 30 days old, the backup drive now reads
  **Replace soon**, or a backup was deleted. Back up again, or onto a healthier drive.
- **"It says Back up this Quark, but I backed up before."** A backup made by an older version of Quark is no longer
  read. See [Backups made by an older Quark](#backups-made-by-an-older-quark).
- **"The bell says A backup failed its check."** Something in that backup is missing or damaged. Back up onto the drive
  again. If it happens again, replace the drive.
- **"A drive says Unknown."** Quark couldn't read its health. The drive may still work, but don't count on it as your
  only copy.
- **"The card says Quark can't reach this drive until it restarts."** An admin can choose **Restart Quark** in
  **Settings → Updates and maintenance**, then mount the drive.

## Related

- [System](/docs/system): Health and Jobs, two more sections of Settings
- [How It Works](/docs/start/how-it-works): why your files live on the drive and not in the box
- [Security Guide](/docs/help/security-guide): the 3-2-1 backup rule
- [Getting Started](/docs/start/getting-started): day-to-day use of Files and Trash

## Nerd Notes

Checked against quark v0.70.0. The product's `docs/architecture/backup.md` at this tag still describes the older
folder layout. The notes below follow the v0.70.0 source.

### Where files live on a drive

On a plugged-in drive, Quark's data directory is `<mount>/quark/data`. Files are in `quark/data/files/` and the trash is
beside it in `quark/data/trash/`. Nothing outside `quark/data` is shown in Files.

USB drives are watched through `udisks2` and auto-mounted. Quark mounts the largest partition that has a filesystem
(`storageutil.PickPartition`), so a Windows-formatted drive that starts with a small reserved partition mounts too.
exFAT, FAT (`vfat`) and NTFS (`ntfs`, `ntfs3`, `ntfs-3g`) are mounted with the Quark service user's uid and gid so it
can write to them. A drive with no filesystem Quark can read answers **Mount** with 400, "this drive has no readable
filesystem".

A drive marked `needsRestart: true` is listed and not mounted. Its card says "Quark can't reach this drive until it
restarts." The published container image does not install `udisks2`, which is how this release lists and mounts
drives. See [Self-Hosting](/docs/nerd-notes/self-hosting).

Chat attachments are stored as ciphertext in `chat-attachments/` in the Quark's data directory, beside `files/`, not
inside it. A backup includes those files with the rest of the data directory. The chat rows themselves are in the
database dump.

### Snapshot layout

Each backup is a restic snapshot in `backups/restic/` on the backup drive (`pkg/backup/restic.go`). The repository
is encrypted with a password Quark keeps for that install. A run is named `YYYY-MM-DD HH.MM` in the Quark's local
time. A second run in the same minute gets `(2)`.

The snapshot holds each source drive's files and one database dump, `postgres_backup.dump`, written with `pg_dump`
in custom format, plus a `.mac` that binds the dump to this Quark. Chat, the vault, albums, and favorites are in
that dump. `restic` and `pg_dump` must be on the Quark's `PATH`.

Unchanged files are not stored again. A drive's own `backups/` folder and `.quark-versions/` are left out. A backup
that does not finish leaves no complete run.

The sources are the data drives: every managed device except the target and the other `snapshot-backup` drives.

While free space is short, a backup deletes the oldest complete run, one at a time. It never prunes the newest run
or a run a restore is reading. If that is not enough, it fails with "not enough space on <drive> for this backup:
delete old backups or use a bigger drive".

Snapshots from before this layout, including dated folders of ordinary files, are not read by restore, Verify, the
run list, protection, or the reminders.

The vault export needs no password. Each account's vault key is stored wrapped under that account's password and, when
the client had it, its recovery phrase, so the copy is exactly as private as the live database. Older snapshots may
hold `vault_backup.db`, the retired household vault encrypted under a separate recovery password. This version doesn't
read it.

### Restoring chat, albums and favorites

`restore-chat` and `restore-library` take `{deviceSerial, run, password}`. `password` is the admin's auth key, not the
raw password, and both routes share the sign-in rate limit. An empty `run` means the newest complete run.

- The drive must have the `snapshot-backup` role (400 otherwise). No run, or an unknown run, is 404. A wrong auth key
  is 403, and a raw password is 426.
- The `.mac` beside the database dump is checked first. The key comes from this install's salt secret, which is in
  the main database and in no snapshot. A dump another Quark wrote, a dump changed since, or a dump with no `.mac`
  is refused with 400 and nothing changes. A Quark moved with `quark bundle` keeps its secret and can restore its
  own snapshots.
- Chat and library restore read the matching tables from `postgres_backup.dump`.
- Chat restores only into an empty chat (409 otherwise). It answers `{channels, messages, unmatchedUsers, run}` and
  sends `chat_channel_changed` to every channel's members. Attachment files live in `chat-attachments` in the data
  directory, which the chat export does not copy.
- The library restores only while no account has an album of its own, a favorite, an archive or private mark, or a
  tag (409 otherwise). It answers with counts, `unattachedDriveItems`, `unmatchedUsers` and `run`.

`library_backup.db` is not ciphertext. It names albums and the photos in them, including which photos each account
marked archived or private.

### Protection and reminders

`GET /api/v0/storage/protection` returns `level` (`unprotected`, `basic`, `protected`), `sentence`, `nextStep`
(`assign-backup-role`, `start-backup`, `keep-one-elsewhere`), `dataDrives` and `backupDrives`. On a fresh Quark:

```json
{
  "level": "unprotected",
  "sentence": "Built-in storage is only on this Quark. Assign the backup role to another drive.",
  "nextStep": "assign-backup-role",
  "dataDrives": [
    { "serial": "", "name": "Built-in storage", "level": "unprotected", "copies": [] }
  ],
  "backupDrives": []
}
```

Each data drive has `serial`, `name`, `level` and `copies` (`backupSerial`, `backupName`, `copiedAt`, `counts`,
`reason`). Each backup drive has `serial`, `name`, `state` (`no-copies`, `receiving`, `current`, `behind`, `away`,
`retired`), `holds` and `newestCopy`.

A copy is the newest complete run that names the data drive. It counts when it is inside 30 days
(`protectionutil.StaleAfter`), its backup drive isn't `replace-soon`, and the backup drive is on a different physical
disk from the data drive. Two partitions of one backup disk count once. The top-level `level` is the weakest data
drive's. A backup drive that is unplugged keeps counting, from the `backupRuns:<serial>` row written at its last scan.
The live mirror on a USB default-storage drive is not a copy. Offsite isn't tracked.

`GET /api/v0/notifications` gives an admin `backup_due` while no backup drive holds a complete run, or `backup_stale`
once the newest run on any backup drive is at least 30 days old (`notificationutil.BackupStaleAfter`). Non-admins get
an empty list. The list is worked out on request, so reminders never pile up.

### Scheduled checks

`backup.CheckDueBackups` runs every 15 minutes. It checks an attached backup drive when a run finished after the last
check, or when the last check is 7 days old. It skips a drive that is away, or that has a backup or restore waiting or
running. The check is `restic check` without reading every file's data, so it is lighter than **Verify**, which does. The
result is one settings row per drive, `backupCheck:<serial>`. A **Verify** from the card is not recorded there.

`GET /protection` carries the result as `backupDrives[].lastCheck`. Its `copies` and `lastCheckedAt` are what the app menu's
line shows, for the least protected drive. A copy made before a failed check does not count. An admin's
`GET /api/v0/notifications` has one `backup_check_failed` per failed drive. Each check publishes `backup_checked` to every
account. This section was checked against the quark v0.72.0 source.

### Drive health

`GET /api/v0/storage/devices/status` carries `health` on each device: `verdict` (`healthy`, `watch`, `replace-soon`,
`unknown`), a one-sentence `reason`, the readings, and `worseThanDefault`. On Linux it comes from `udisks2`
(`pkg/util/storageutil/disk_health.go`). If `udisks2` is not running, the verdict is `unknown`. A verdict is cached
for 15 minutes.

40,000 or more power-on hours, or reallocated sectors, give `watch`. Pending sectors, a failed SMART status, or a
worn-out SSD give `replace-soon`.

### Endpoints

All paths are under `/api/v0/storage`. Built-in storage is the serial `""`, as a source and as a target. The app shows
**Storage and backups** to admins only, but the three read routes still answer any signed-in account.

| Method and path                                 | Who      | Notes                                                |
| ----------------------------------------------- | -------- | ---------------------------------------------------- |
| `GET /devices/status`                           | any user | drives, usage, role, health, `needsRestart`          |
| `GET /protection`                               | any user | protection level                                     |
| `GET /devices/snapshot-backup/status/:id`       | any user | a backup job's progress                              |
| `PUT /devices/role`                             | admin    | `serial`, `role`, credentials, `acknowledgeHealth`   |
| `POST /devices/snapshot-backup`                 | admin    | target, `sourceSerials`, `acknowledgeHealth`         |
| `POST /devices/snapshot-backup/verify`          | admin    | `deviceSerial`, `run`, `full` (the app sends `true`) |
| `GET /devices/snapshot-backup/runs`             | admin    | `?deviceSerial=`; complete runs, newest first        |
| `DELETE /devices/snapshot-backup/runs`          | admin    | `deviceSerial`, `run`; permanent, 409 while busy     |
| `GET /devices/snapshot-backup/schedule`         | admin    | `?deviceSerial=`; adds `due`, `waitingForDrive`      |
| `PUT /devices/snapshot-backup/schedule`         | admin    | `deviceSerial`, `cadence`, `sourceSerials`           |
| `POST /devices/snapshot-backup/restore-files`   | admin    | `deviceSerial`, `run`, `missingToBuiltIn`; a job     |
| `POST /devices/snapshot-backup/restore-chat`    | admin    | `deviceSerial`, `run`, `password` (auth key)         |
| `POST /devices/snapshot-backup/restore-library` | admin    | `deviceSerial`, `run`, `password` (auth key)         |
| `POST /devices/usb/:serial`                     | admin    | mount a USB drive                                    |
| `DELETE /devices/usb/:serial`                   | admin    | unmount a USB drive; this is **Eject**               |
| `PATCH /devices/rename`                         | admin    | rename a drive; the app has no button for it         |
| `GET /devices/camera-card`                      | admin    | `?deviceSerial=`; what the card holds                |
| `POST /devices/camera-card/import`              | admin    | `deviceSerial`, destination, `eject`; a job          |

`POST /devices/snapshot-backup` returns a `jobId`, and so does a schedule `PUT` that starts a due backup at once.
Empty or absent `sourceSerials` means every data drive. A source that is the target, another backup drive, or not
attached is 400.

Verify checks one run, the newest unless `run` names another, and names it in its answer. With `full: true` it hashes
every file. Without it, only sizes are compared. A drive with no run answers 400, "nothing to verify yet: back up onto
this drive first".

A camera card is a USB drive with a `DCIM` folder at the top. The import copies into `<folder>/<YYYY>/<YYYY-MM-DD>/` by
the EXIF capture date, or the file's own date when there is none. It skips a file whose SHA-256 the Quark already holds,
where the caller can read it. The card is only read. One import runs from a card at a time, and a second is 409. Checked
against quark v0.73.0.

`cadence` is `off`, `daily`, `weekly` or `monthly`. Anything else is 400. The Quark checks schedules every 15 minutes
and on every drive change. A schedule is due when the newest run holding its sources is older than 24 hours, 7 days or
30 days. After a scheduled backup fails, the next one waits 6 hours.

Setting `default-storage` or `snapshot-backup` on a `replace-soon` drive, or starting a backup onto one, answers 409
unless `acknowledgeHealth` is `true`. A second backup onto a drive that already has one pending or running also
answers 409. Backups run on the Quark's job queue, so reloading the page doesn't stop one. Deleting or pruning a run
publishes `backup_deleted`, and a schedule change publishes `backup_schedule_changed`. Both reach admins only.
