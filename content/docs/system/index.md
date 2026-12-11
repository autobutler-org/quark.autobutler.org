---
title: System
description: Check how your Quark is doing — what each Health reading means, your drives and backups, and Jobs
navigation:
  title: System
  order: 1
---

# System

The **System** page tells you how your Quark is doing: how hard it's working, which drives it can see, how well your
files are backed up, and what long jobs it's busy with.

**Health** and **Storage** are for admins. **Jobs** is for everyone, so each person can follow their own uploads and
jobs.

If you're an admin, it's a good place to look now and then, and before a big upload.

## How to use it

![The Health tab, with bars for CPU, memory, disk and temperature, and a banner saying some readings are elevated.](/assets/docs/health.webp)

If you're an admin:

1. Open **System** from the app drawer.
2. It opens on the **Health** tab. Pick **Storage** or **Jobs** along the top to switch.
3. Tap the refresh button in the top bar for fresh numbers right away.

If you're not an admin, there is no **System** row in your drawer. You get to **Jobs** from the badge in the top bar
that appears while an upload or a job of yours is running. See [Ways into Jobs](#ways-into-jobs). If you follow a link
to Health or Storage, Quark takes you to Files and says "Only an admin can open that page."

The three tabs:

- **Health** (admins): live readings for the processor, memory, disk and temperature.
- **Storage** (admins): your drives, how healthy they are, and how well your files are protected.
- **Jobs** (everyone): uploads in progress and long-running work, such as converting a video or a backup.

---

## Health

Health shows up to four readings, each with a bar:

- **CPU**: how busy the processor is. Below the bar, one small chip per core shows how busy that core is.
- **Memory**: how much memory is in use, out of the total.
- **Disk**: how full the Quark's own disk is, the one that holds its data and its system software. Drives you plug in
  are not counted here. You'll find them on the **Storage** tab.
- **Temperature**: the hottest reading, in °C. Shown only when the Quark has a temperature sensor.

Above the readings, a summary says **All systems healthy**, **Some readings are elevated**, or **Issues detected**.
When the Quark itself raises an alert, it's listed under the summary. One of those alerts says the Quark's database is
not answering. If that alert stays, see [Help](/docs/help).

### When a bar turns orange or red

Each reading has a limit. A bar turns orange at three quarters of its limit, and red at the limit.

| Reading     | Orange from | Red (the limit) |
| ----------- | ----------- | --------------- |
| CPU         | 67.5%       | 90%             |
| Memory      | 71.25%      | 95%             |
| Disk        | 67.5%       | 90%             |
| Temperature | 60 °C       | 80 °C           |

A core chip turns orange at 67% and red at 90%.

Under an orange bar, the card says "Elevated. The summary counts this as a warning. An alert is raised at …". Under a
red one it says "Over the … limit — this raises an alert."

Two things worth knowing:

- **CPU has to stay high.** The CPU bar turns red as soon as it reaches 90%. The Quark only raises its own alert after a
  full minute at 90% or more. A short spike while a photo uploads is normal.
- **80 °C is where a Raspberry Pi 5 starts slowing itself down** to cool off. If Temperature sits near the limit, give
  the Quark more room to breathe.

If something stays red, see [I'm having performance issues](/docs/help#im-having-performance-issues).

### How often it updates

Health refreshes itself every 15 seconds, but only while the Health tab is on screen. To change that, go to **Settings
→ General → Auto-refresh interval**. The interval is saved with your account, so it follows you to your other devices.

---

## Storage

The **Storage** tab is about your drives and your backups. Only admins can open it.

- **How protected your files are**: a card at the top rates your files **Unprotected**, **Basic** or **Protected**,
  depending on how many backup drives hold a recent copy of each drive. It also suggests your next step, and has a
  **Back up now** button.
- **Each drive**: its name, how full it is, its role, and its health: **Healthy**, **Watch**, **Replace soon** or
  **Unknown**. A drive that holds your files also shows when it was last backed up.
- **Each backup drive**: what it holds, its backups, and the buttons to back up, set a schedule, check a backup,
  restore from one, and eject the drive.

A collapsed **Where things live** card sits at the top of the tab. Open it for a short map of where Quark keeps
people, folder access, connected clients, disks and passwords, each with a link.

The buttons that change things are admins only: **Mount**, **Set Role**, **Eject**, and on a backup drive **Back up
onto this drive**, **Schedule**, **Verify**, **Restore files**, **Restore vaults** and **Restore chat**.

[Storage and Backups](/docs/system/storage-and-backups) explains every part of this tab, and walks you through making
a backup.

**Settings → General → Storage devices** opens this tab too.

---

## Jobs

The **Jobs** tab shows two things: your uploads, then long-running work on the Quark, newest first. If there is
nothing to show, it says **No jobs yet**.

### Uploads

Your uploads are listed first, from any device you're signed in on. Start an upload on your phone and you can watch it
here on your computer.

Each upload shows how much has been sent out of the total, how fast it's going, about how long is left, and where
it's at:

- **Uploading**: on its way.
- **Finishing**: every byte has arrived and the Quark is putting the file in place.
- **Stalled**: nothing has arrived for 30 seconds. Check the connection on the device that is sending.
- **Uploaded**, **Failed**, **Canceled** or **Timed out**: it has ended.

**Cancel** stops an upload that is still going, even one that another of your devices started.

Uploads that have ended stay on the list for 24 hours. Quark keeps your last 50.

### Long-running jobs

Each job shows its progress and where it's at: **Queued**, **Running**, **Completed**, **Failed** or **Canceled**.

These kinds of work are listed:

- a video conversion, started with **Convert video** in Files
- a backup onto a backup drive, and **Restore files** from one. A backup also shows its progress on the drive's card
  on the **Storage** tab.
- a photo export, and an edit preset applied to a selection of photos, both started in Photos

Use the buttons on a job's row:

- **Cancel** stops a job that is queued or running.
- **Retry** runs a failed job again.

An admin sees everyone's jobs. Everyone else sees the jobs they started, for files they can still open. A backup
that Quark starts on a schedule belongs to no one, so only admins see it.

If the Quark restarts in the middle of a job, the job goes back to **Queued** and runs again from the start.

Quark keeps each person's last 100 finished jobs, for up to 30 days. Jobs that are queued or running are never
cleared.

Your uploads are listed here too, above the jobs, from every device you use. Each one shows how much has been sent, how
fast, and how long is left. It also says whether the upload is still going, has stalled, finished, failed, was
canceled or timed out. You can cancel an upload that is still going, even one started on another device. Finished
uploads stay on the list for a day. Uploads count toward the badge in the top bar, and while one runs, the **Upload**
button's menu in Files has **Show progress**, which opens this tab.

### Ways into Jobs

- While a job or an upload is running, a badge in the top bar counts them. Tap it to open the Jobs tab. This is the
  way in for someone who isn't an admin.
- While an upload runs in Files, the **Upload** button's menu has **Show progress**, which opens the Jobs tab.
- Starting a conversion shows "Conversion started" with **View**, which opens the Jobs tab.
- When a conversion finishes, a message says so, with **Show** to open the folder holding the new file.
- When a job fails, a message says so, with **View** to open the Jobs tab.

---

## What Quark tells you, and where

Quark only tells you things inside the app. It doesn't send emails, text messages or push notifications to your phone.

- **The bell in the top bar** carries backup reminders, for admins. It reminds you while no backup drive holds a
  backup, or when the newest backup is 30 days old or more. Each admin can turn either reminder off under **Settings →
  General → Notifications**.
- **Everything else shows up on this page.** A full disk or a hot Quark turns a bar orange or red on the **Health**
  tab. Nobody gets a message about it.

So if you're an admin, open **System → Health** now and then, especially before a big upload.

---

## Related

- [Storage and Backups](/docs/system/storage-and-backups): your drives, their health, and making a backup
- [Settings Reference](/docs/settings): the auto-refresh interval and the reminder switches
- [Accounts and Sharing](/docs/users): what admins can do that members can't
- [Help](/docs/help): troubleshooting

## Nerd Notes

Checked against quark v0.69.0.

**Tab addresses.** Each tab has its own route: `/system/health`, `/system/storage` and `/system/jobs`. A bare
`/system` opens Health. Older `/health`, `/devices` and `/jobs` links still work and open the matching tab.

**Who can open what.** The admin-only rule for Health and Storage is in the app: `adminRoutes` in `lib/router.dart`
lists `/system/health` and `/system/storage`, and the drawer shows **System** to admins only. The read routes did not
change. `GET /api/v0/health`, `GET /api/v0/storage/devices/status` and `GET /api/v0/storage/protection` still answer
any signed-in account. The routes that change a drive are admin-only on the server.

**Health.** `GET /api/v0/health` returns the readings and the Quark's own alerts. The limits are constants in
`pkg/util/healthutil`: CPU 90%, memory 95%, disk 90%, temperature 80 °C. The bars warn at 75% of each limit; the
per-core chips warn at a whole 67%. The server raises its CPU alert only after `CPUSustainedDuration`, 60 seconds at or
above the limit. Temperature is the hottest thermal zone, and the card is hidden when that reads 0. The Disk bar
measures the filesystem holding the Quark's data directory. Every request also pings the database
(`healthutil.CheckDatabase`). If it does not answer within 2 seconds, `healthy` is `false` and the alert reads "The
SQLite database is not answering", or "The PostgreSQL database is not answering".

**Auto-refresh.** The interval is `refreshIntervalSeconds` in the account's settings (`GET` and `PUT
/api/v0/settings/me`, 0 to 3600, where 0 turns it off). It defaults to 15 seconds, and only runs while the tab is
visible.

**Jobs.** `GET /api/v0/jobs?kind=…` lists jobs. The app asks for every kind in `JobKinds.all` (`lib/models/job.dart`):
`video-transcode`, `snapshot-backup`, `snapshot-restore`, `photo-export`, `photo-file-export` and
`photo_apply_preset`. `GET /api/v0/jobs/{id}` reads one, `DELETE /api/v0/jobs/{id}` cancels, and
`POST /api/v0/jobs/{id}/retry` retries. Retention is `MaxFinishedJobsPerAccount = 100` and `FinishedJobMaxAge = 30
days` in `pkg/util/jobutil`. Live progress arrives as `job_*` events on the event socket. A backup also reports
through the `backup_*` events, which is what the Storage tab follows. A scheduled backup is queued as the system (user
0), so only admins list it. A job that was running through three crashes comes back failed with "interrupted by
restart".

**Uploads.** `GET /api/v0/files/upload-sessions` returns the caller's sessions as `active` and `finished`, and an
`upload_session_changed` event announces each change. Ended sessions are kept for `FinishedSessionMaxAge`, 24 hours,
up to `MaxFinishedSessionsPerUser`, 50 (`pkg/util/uploadutil`). **Stalled** is worked out in the app: no byte for
`UploadConfig.stallAfter`, 30 seconds.

**Notifications.** `GET /api/v0/notifications` derives the list on each request; nothing is stored. An admin gets
`backup_due` while no backup drive holds a complete backup, and `backup_stale` once the newest one on any backup
drive is 30 days old; other accounts get neither. A backup drive that is unplugged still counts, from what the Quark
read the last time it was attached. Deleting the last backup brings `backup_due` back. A type listed in your
`disabledNotifications` (`PUT /api/v0/settings/me`) is left out. Quark has no push, email or SMS channel: there is no
notification service dependency in `go.mod` or `pubspec.yaml`.

**Storage.** The Storage tab's endpoints, drive health readings and backup layout are in the
[Storage and Backups Nerd Notes](/docs/system/storage-and-backups#nerd-notes).
