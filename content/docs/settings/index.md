---
title: Settings Reference
description: Every Settings tab and card, the admin-only controls, and what Delete account and Reset this Quark erase
navigation:
  title: Settings Reference
  order: 1
---

# Settings Reference

Settings is where you make Quark look and behave the way you like. You also manage your account and your sessions
there, and turn remote access on or off. Admins look after updates and the household's shared choices there too.

This page goes through each tab in order. Items marked **admins only** don't appear for other accounts. If someone
tries one anyway, Quark refuses.

Not sure whether you are an admin? See [Accounts and Sharing](/docs/users).

## How to use it

1. Open **Settings** from the app drawer.
2. Pick a tab along the top: **General**, **Account**, **Network**, **Updates** or **About**.
3. Make your change. Most settings save the moment you change them. There is no Save button to look for.

Each tab has its own link, so you can bookmark one or send it to someone in your household.

---

## General

- **Backend hosts**: the Quarks this app knows about. Add one, edit it, remove it, or tap one to switch to it. See
  [Adding a Quark by name](#adding-a-quark-by-name) below.
- **Theme**: **System**, **Light** or **Dark**. It belongs to your account, so it follows you to your other devices.
- **High contrast**: stronger colors and bolder outlines, so text and buttons are easier to see. Saved on this device
  only.
- **Left-handed mode**: moves the menu button and the menu to the right, and floating buttons to the left. Saved on
  this device only.
- **Theme color**: pick a swatch, or drag the hue slider for a color of your own. It belongs to your account on this
  Quark, so it follows you to your other devices. **Use this Quark's default** goes back to the household color.
- **This Quark's default**: admins only. The theme color for everyone who hasn't picked their own.
- **Calendar opens on**: whether [Calendar](/docs/calendar) opens on **Day**, **Week**, **Month** or **Upcoming**.
  Saved on this device only.
- **Notifications**: admins only. One switch for each backup reminder: **No backup yet** and **Backup out of date**.
  Turning one off affects only you. Other admins still get it.
- **Photos on this device**: in the phone and desktop apps, not in a web browser. Photos you open are kept on the
  device, so they open quickly and without a connection. See [Photos kept on a device](#photos-kept-on-a-device) below.
- **Albums kept on this device**: in the phone and desktop apps. The albums you chose to keep for looking at with no
  connection, each with **Remove**. Also covered [below](#photos-kept-on-a-device).
- **Photo downloads**: **Original** or **Most compatible (JPEG)**. It decides what **Download** saves for an iPhone
  HEIC photo. See [Photo downloads and photo details](#photo-downloads-and-photo-details) below.
- **Photo details in downloads**: two switches, **Remove location from photos I download** and **Also remove camera
  details**. Also covered [below](#photo-downloads-and-photo-details).
- **Folders in Photos**: which folders [Photos](/docs/photos) shows for your account. See
  [Folders in Photos](#folders-in-photos) below.
- **Auto-refresh interval**: how often pages that update themselves, like Health and the drive list, check for new
  numbers. It starts at 15 seconds. You can pick anything from 10 seconds to 5 minutes, or **Disabled**. It belongs to
  your account, like the theme.
- **Demo mode**: Photos shows built-in sample photos and albums instead of your library. The samples come with the app,
  so nothing is fetched from your Quark. Your real files are not affected.
- **Storage devices**: a shortcut to your drives, on the **Storage** tab of the [System](/docs/system) page. That tab
  is for admins. Anyone else who taps it lands in Files with "Only an admin can open that page."

A new account starts with a copy of the settings of the admin who made or approved it: theme, theme color and
auto-refresh interval. After that the account keeps its own, and the admin's later changes don't reach it.

### Adding a Quark by name

When you add a Quark by name, such as `quark.local`, `quark.lan` or just `quark`, the app tries what you typed first. If
that doesn't answer, it tries the other spellings of the same name. This helps when your router names devices its own
way, or when your phone can't look up `.local` names. Older Android phones, before version 12, are one example. The
app saves whichever name answered.

If none of them answers, the form says it couldn't connect and keeps what you typed. Try the Quark's IP address
instead. An IP address, or a full name like `nas.example.com`, is used exactly as you typed it.

In the apps, a Quark's menu under **Backend hosts** can also show **Forget certificate** and **Review certificate**.
[Connecting](/docs/start/connecting#the-phone-apps-handle-it-themselves) explains when to use them.

### Photos kept on a device

In the phone and desktop apps, **Photos on this device** keeps the photos you open on that device, so they open
quickly and still open with no connection. The card says how much space they use now.

- Pick a size limit from **Up to 256 MB** to **Up to 4 GB**. It starts at 1 GB. When the limit is reached, the photos
  you opened longest ago go first.
- **Clear cached photos** removes them all from the device. Your photos on the Quark are not touched.
- The copies stay private to the app. Signing out on that device, deleting your account, or removing that Quark from
  the app deletes them.

A web browser doesn't have this card. It uses the browser's own storage instead.

**Albums kept on this device** lists the albums you chose to keep, with whether each holds **Previews** or **Full
originals**, its size, and its status, such as **Ready offline** or **Waiting for Wi-Fi**. To keep an album, open its
menu in Photos and choose **Keep on this device**. **Remove** stops keeping it and frees the space. Kept albums don't
count against the size limit above.

### Photo downloads and photo details

**Photo downloads** decides what a plain **Download** saves for an iPhone HEIC photo:

- **Original**: the photo exactly as it was taken. It stays HEIC, which some computers and websites cannot open. This
  is how it starts.
- **Most compatible (JPEG)**: HEIC photos download as full-size JPEGs that open anywhere, with the date they were
  taken. Other photos are unchanged.

The choice belongs to your account. The phone or browser you are using does the converting, so the card shows only
where that is possible: in the iPhone and Android apps and in a web browser. A browser that can't read HEIC saves the
original and says so.

**Photo details in downloads** decides what a downloaded photo says about where and how it was taken:

- **Remove location from photos I download**: on to start. Copies you download leave out where the photo was taken.
  The photo on your Quark keeps its location.
- **Also remove camera details**: off to start. It also leaves out the camera and lens make, model and serial numbers.

Both work on JPEG, PNG and WebP photos only. HEIC, RAW and video files download unchanged, and Quark tells you when a
location could not be removed. Both belong to your account. [Photos](/docs/photos) covers downloading one photo with
or without its location.

### Folders in Photos

By default Photos gathers pictures from every folder your account can open. **Folders in Photos** changes that for your
account, on all your devices.

1. Under **Photos shows**, pick **Everything except these folders** or **Only these folders**.
2. Tap **Add folder** and choose a folder. A folder on a plugged-in drive names its drive.
3. To undo it, tap **Remove** beside the folder.

Nothing is moved or deleted. A folder left out of Photos is still in Files, and Photos shows "Some folders are not shown
in Photos." with a **Change** button. If you move or rename the folder in Files, the rule follows it. With **Only these
folders** and no folder added yet, every folder still shows.

---

## Account

From top to bottom:

- **Profile**: your profile picture. See [Accounts and Sharing](/docs/users#profile-picture).
- **Change password**: type your current password, then the new one twice. A new password needs at least 8
  characters. You stay signed in on this device. Every other place your account is signed in is signed out, and has to
  sign in again with the new password. If your [vault](/docs/vault) opens with your current password, it opens with
  the new one from then on.
- **Sign out**.
- **Sessions**: every place your account is signed in. Sign out one of them, or tap **Sign out everywhere else**.
- **Users and groups**: admins only. A shortcut to the Users page. Everyone else sees **Accounts are managed by an
  admin** here instead.
- **Account and data**: set apart at the bottom. It opens a page with **Delete account**, explained
  [below](#delete-account-vs-reset-this-quark). **Reset this Quark** is not here. It is on the **Updates** tab, under
  **Maintenance**.

---

## Network

- **Remote access**: lets your household use Quark away from home, the same way you do on your WiFi. It's off until an
  admin turns it on here. An admin taps **Set up remote access**, then **Turn on remote access**. It takes about 30
  seconds. An admin can **Turn off** remote access again at any time, and that applies to everyone in the household.
  Everyone else sees whether it's on, and a note to ask an admin. See [Remote Access](/docs/settings/remote-access).
- **This phone**: in the iOS and Android apps only. **Remote access on this phone** pauses remote access for this phone
  alone. Pause it **For 1 hour**, **Until I'm back on home Wi‑Fi**, or **Until I turn it back on**. The desktop app
  says "Remote access isn't available in the desktop app yet. At home, Quark works as usual." in its place.
- **Connected devices**: the browsers and apps that have talked to this Quark, such as "Chrome on macOS" or "Quark
  app", with when each was last active. Admins can **Remove from this list**. That only tidies the list. It doesn't
  sign the device out, and the device shows up again the next time it connects. To sign a device out, use **Sessions**
  on the Account tab.
- **Device name**: admins only. The name your Quark goes by on your home network, such as `quark.local`. Not shown on a
  Quark that can't be renamed.
- **SSH access**: admins only. A command-line login to the Quark, for people comfortable with a terminal. It's off
  until an admin turns it on. Most households never need it. See [SSH Access](/docs/settings/ssh).

Admins also see a folded **Where things live** card at the top of this tab. It says where people, sharing, connected
clients, disks and passwords are each managed, with a link to each page.

---

## Updates

- **Quark version (installed)**: the version your Quark is running, with **What's in this release**.
- **Update Quark to version** and **Start update**: admins only. Pick a newer version and start the update. Quark
  restarts to finish, so it's away for a moment.
- Updates are manual. Quark doesn't update itself: an admin starts each one. There is no automatic updates switch.

More on versions and release notes: [Versions and release notes](/docs/settings/versions).

### Maintenance

Admins only. Below the version card, the **Maintenance** group holds four things, in this order. Other accounts don't
see the group at all.

- **Repair installation**: on a Quark installed straight onto its device. It restarts Quark, which sets its system
  setup right again. Quark is unavailable for a few seconds. Use it when support asks you to.
- **Restart Quark**: turns Quark off and back on. See [Restart Quark](#restart-quark) below.
- **Music library**: **Rescan music library** looks through every drive for music again. Use it if a song is missing
  from [Music](/docs/music). Quark queues the scan, and Music lists what it finds when the scan is done.
- **Reset this Quark**: the last entry, in its own red box. It erases what you tick. Read
  [Delete account vs Reset this Quark](#delete-account-vs-reset-this-quark) before you use it.

### Restart Quark

Admins only. **Restart Quark** turns Quark off and back on, "if something is not working the way it should." Tap it,
then **Restart** to confirm. Quark is unavailable for a few seconds, and anything in progress, like an upload, stops.
The section says **Restarting…**, then **Quark is back.**

If Quark hasn't come back after about a minute and a half, it says "Quark didn't come back after restarting. Check
that it's running on the device, then reload this page." A restart, a repair and an update can't run at the same time.

It only shows on a Quark that something will start again: one installed straight onto its device, or a container set
up for it. Anywhere else the button isn't there. **Repair installation** restarts Quark too, and also sets its system
setup right. If you only want a fresh start, use **Restart Quark**.

---

## About

- The app's version.
- **Help & Support**: **Visit support page** and **Report an issue**. In the iOS and Android apps it also has **Copy
  app logs**, which copies this device's app log so you can paste it into a bug report. Nothing is sent anywhere.
- **Terms of Service**.
- **API Explorer**: "Browse and call this Quark's API as yourself." Any account can open it. It is for the curious: it
  lists the requests your Quark answers, and lets you try one. It acts as you, with your permissions. A request that
  changes something really changes it, so the page asks you to confirm first. Most people never need it.
- **Software Bill of Materials**: every building block Quark is made from, with its version.

### When a Features tab appears

Sometimes Quark ships a feature in beta. While it does, admins get a sixth tab, **Features**, with a switch to turn
each beta on or off for the whole household. Right now nothing is in beta, so the tab doesn't appear.

Turning a beta off hides it from everyone, but its data is kept. Turning it back on brings everything back. A beta
switch hides a feature; it doesn't lock data away.

---

## Delete account vs Reset this Quark

They live in different places, because they do very different things. **Delete account** is on **Settings → Account →
Account and data**, and removes one account. **Reset this Quark** is on **Settings → Updates**, under **Maintenance**,
and can wipe the whole Quark. Read the confirmations carefully.

### Delete account

Anyone can delete their own account. It asks for your password, then deletes your account and signs you out
everywhere. It can't be undone.

- **Your vault goes with your account.** Every login you saved in it is deleted.
- **Your files stay on the Quark.** The folders you owned are handed to the Quark's longest-standing admin.
- **If yours is the only account,** the Quark goes back to first-time setup. Your files are still on it, and whoever
  sets it up next can open them. To erase them too, use **Reset this Quark** instead.
- **The last admin can't leave others stranded.** If you are the only admin and other accounts exist, Quark says:
  "This Quark needs at least one admin. Make someone else an admin first."

To remove someone else's account, an admin uses the Users page instead. See
[Accounts and Sharing](/docs/users#turning-off-and-removing-accounts).

### Reset this Quark

Admins only. Open **Settings → Updates**, scroll to **Maintenance**, and tap **Reset this Quark**.

With **Accounts and settings** ticked, it returns the Quark to first-time setup and every account goes, yours
included. Untick that box and every account stays, and the Quark does not go back to setup. It can't be undone.

You choose what to erase:

- **Accounts and settings**: ticked to start. Every account, album, calendar and setting on this Quark. Every person's
  vault lives here too, so every saved login goes with it.
- **Stored files**: ticked to start. Every photo and document stored on the Quark itself.
- **Quark data on attached drives**: unticked to start. Only Quark's own folder on the drives attached right now.
  Anything else on those drives is left alone.

Before you confirm, the dialog reads back what the reset erases and what it keeps. It needs your password and at least
one box ticked. A wrong password changes nothing: "That password isn't right. Nothing was deleted."

Two warnings before you tap:

- **Unticking a box leaves data on the Quark.** If the accounts go, whoever sets it up next can reach whatever you
  leave. If they stay, everyone who can still sign in can reach it.
- **Quark data on attached drives is the one part nothing can bring back.** That includes a backup, if the backup is on
  one of those drives. That's why it starts unticked.

After a reset, the Quark restarts within a few seconds, so the app may briefly lose touch with it. That is true
whichever boxes you ticked.

---

## Related

- [Accounts and Sharing](/docs/users): admins, members, sharing, and the Users page
- [Remote Access](/docs/settings/remote-access): using Quark away from home
- [SSH Access](/docs/settings/ssh): the admin's command-line login
- [Versions and release notes](/docs/settings/versions): which version you run and what changed
- [System](/docs/system): Health, Storage and Jobs
- [Vault](/docs/vault): your own saved logins

## Nerd Notes

**Tab addresses.** Each tab has its own route: `/settings/general`, `/settings/account`, `/settings/network`,
`/settings/updates`, `/settings/about`, and `/settings/features` while a beta exists. A link to `/settings/features`
with no beta registered opens General. **Account and data** is `/settings/account-and-data`. The API Explorer is
`/settings/api-explorer`; it needs sign-in and is not admin-only. The **Maintenance** group, **Reset this Quark**
included, is part of `/settings/updates` (since v0.61.1).

**Where each setting lives.** High contrast, left-handed mode, the Calendar default view, demo mode, the photo cache
size and the list of kept albums are stored by the app on the device. Your theme, theme color, auto-refresh interval,
the Docs editor's auto-save and dark page, your photo download choices, your Photos folders and your disabled
notification types are stored on the Quark, per account, behind `GET` / `PUT /api/v0/settings/me`. A new account, made
or approved by an admin, starts with a one-time copy of that admin's theme, theme color, interval and Docs editor
choices; after that it keeps its own. An account the Quark has no settings for yet uploads the first signed-in device's
values. The household default color is stored on the Quark.

**Fields of `/api/v0/settings/me`.** A `PUT` replaces the settings whole, so a field left out goes back to "never
chosen". A value out of range is a `400`.

| Field                                  | Values                                                      |
| -------------------------------------- | ----------------------------------------------------------- |
| `themeMode`                            | `system`, `light` or `dark`                                 |
| `themeColor`                           | empty follows the household color                           |
| `refreshIntervalSeconds`               | 0 for off, up to 3600                                       |
| `documentAutoSave`, `documentDarkPage` | `true` or `false`                                           |
| `disabledNotifications`                | the reminder types this account turned off                  |
| `photoDownloadFormat`                  | `original` or `compatible`; never chosen means the original |
| `removeDownloadLocation`               | never chosen means on                                       |
| `removeDownloadCamera`                 | never chosen means off                                      |
| `photoFolders`                         | `mode` (`exclude` or `include`) and up to 100 `folders`     |

`photoMapEnabled`, `photoMapTiles` and `photoMapCustomTileUrl` are stored too, but the app has no Photo map setting
yet.

**Photo details in downloads.** The app sends the two choices as `stripLocation` and `stripCamera` on
`GET /api/v0/files/download`. The Quark blanks the tags in the copy it sends and marks the answer
`X-Quark-Metadata-Removed: true`. The stored file is never changed. A read with a bearer token and neither parameter
returns the file as stored.

**Photos on this device.** Screen-sized copies get the limit you pick (256 MiB to 4 GiB, 1 GiB to start). Recently
opened originals get a separate 500 MiB. The least recently used go first, and a copy nobody has opened for a year is
dropped. Kept albums have no limit and are never trimmed (`lib/utils/photo_disk_cache_config.dart`).

**Rescan music library.** `POST /api/v0/music/rescan` (admin) answers `202` with a `music_rescan` job.
`GET /api/v0/music/status` reports `trackCount` and, while a scan runs, `scanJobId`.

**API Explorer.** Built from the Swagger document plus the `/// api:` tags on the app's services
(`lib/generated/api_explorer_registry.g.dart`). Requests go out as the signed-in account: the bearer token in the apps,
the session cookie on the web. Anything but a `GET` asks to confirm. A response is cut off at 64 KiB or 10 seconds and
marked truncated, so a download or `/api/v0/events` can't hang the page. It adds no access: a member gets a member's
`403`s.

**Names tried when adding a Quark.** A name ending in `.local`, `.lan`, `.home` or `.localdomain`, or with no dot at
all, is stripped to its base and also tried as `<base>.local`, `<base>.lan` and the bare `<base>`. That covers routers
that stack the suffixes, like `quark.local.lan`. An IPv4 or IPv6 address, `localhost`, and any other dotted name are
tried as typed only.

**Password change.** `PUT /api/v0/auth/password` re-checks the current auth key, then swaps in the new one. In the same
transaction it re-wraps the account's chat identity and vault key under the new password, and signs out every other
session of the account. The session that made the change stays signed in. This has been the behavior since v0.53.0.

**Features.** `GET /api/v0/settings/features` lists the registered beta flags; `PUT /api/v0/settings/features/:key`
flips one (admin only). In v0.69.0 the registry is empty, so the tab is hidden.

**Delete account and reset.** Both are `DELETE /api/v0/auth/account`, with the password's auth key in the JSON body,
never the URL. Delete account sends `account=true` and nothing else. Reset sends `database`, `files` and `devices`
(admin only; a request selecting none is a `400`). The vault tables reference the account with `ON DELETE CASCADE`, so
deleting an account deletes its vault; a `database` reset drops and re-creates the whole database, every vault
included. `devices=true` reaches only the Quark data directory on drives attached at the time. A reset holds the
database write lock while it runs, then every Quark instance on that install restarts within a few seconds.

**SSH.** Keys and a password are managed under `/api/v0/ssh/*`; the login user is always `quark`, root can't sign in
over SSH, and an SSH password needs at least 12 characters. [SSH Access](/docs/settings/ssh) has the commands.

**Other endpoints.**

| What                             | Endpoint                                                                  |
| -------------------------------- | ------------------------------------------------------------------------- |
| Your settings                    | `GET` / `PUT /api/v0/settings/me`                                         |
| Household default color (admin)  | `PUT /api/v0/settings/theme-color`                                        |
| Settings readable before sign-in | `GET /api/v0/settings/public`                                             |
| Sessions                         | `GET /api/v0/auth/sessions`, `DELETE /api/v0/auth/sessions[/:id]`         |
| Connected devices                | `GET /api/v0/devices`, `DELETE /api/v0/devices/:id` (admin)               |
| Remote access                    | `GET` / `POST` / `DELETE /api/v0/settings/remote-access` (changes: admin) |
| Device name (admin)              | `GET` / `PUT /api/v0/hostname`                                            |
| Installed and available versions | `GET /api/v0/version`, `GET /api/v0/version/available`                    |
| Start an update (admin)          | `POST /api/v0/version/update`                                             |
| Repair installation (admin)      | `GET` / `POST /api/v0/admin/repair`                                       |
| Restart Quark (admin)            | `GET` / `POST /api/v0/admin/restart`                                      |
| Software Bill of Materials       | `GET /api/v0/sbom`                                                        |

`GET /api/v0/admin/restart` answers `{"available":bool,"reason":""|"not_supervised"}`. `POST` answers `200`, and the
process exits about two seconds later for its supervisor to start it again. It answers `409` when nothing would start
Quark again, or when an update, restart or repair is already under way; `POST /api/v0/admin/repair` gives the same
second `409`. A container only offers a restart with a restart policy and `QUARK_RESTART_SUPERVISED=1`. See
[Self-Hosting](/docs/nerd-notes/self-hosting).
