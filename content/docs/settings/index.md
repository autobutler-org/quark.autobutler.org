---
title: Settings Reference
description: Every section of Settings, the admin-only controls, and what Delete account and Reset this Quark erase
navigation:
  title: Settings Reference
  order: 1
---

# Settings Reference

Settings is where you make Quark look and behave the way you like, and where you manage your account and your sessions.
For admins, it's also where the whole Quark is looked after: the people on it, its drives and backups, its health,
remote access and updates.

This page goes through each section in order. Items marked **admins only** don't appear for other accounts. If someone
tries one anyway, Quark refuses.

Not sure whether you are an admin? See [Accounts and Sharing](/docs/users).

![Quark's Settings page on a wide screen, with the section list and search box on the left and the Account panel on the
right showing two-factor authentication, sign-in security, and active sessions.](/assets/docs/settings-overview.webp){width="1600"
height="1000"}

## How to use it

1. Open **Settings** from the app drawer. You see one list of sections.
2. Pick a section. On a phone it opens on its own page, with a back button to the list. On a wide window the list stays
   on the left and the section opens beside it.
3. Make your change. Most settings save the moment you change them. There is no Save button to look for.

The list has three groups:

- **For you**: [Appearance](#appearance), [This device](#this-device), [Notifications](#notifications), [Apps](#apps),
  and [Account](#account).
- **This Quark**: [People, Storage and backups, Health, and Jobs](#people-storage-health-and-jobs),
  [Network and remote access](#network), and [Updates and maintenance](#maintenance).
- **Help**: [About](#about).

Changes under **This Quark** apply to the whole household, so those sections are admins only. The one exception is
**Jobs**, which everyone has. If you're not an admin, it's the only row you see in that group.

Not sure where a setting is? Type a word such as "theme" or "backup" in **Find a setting…** at the top of the list. The
results say which section each setting is in. Tap one to open that section.

The list also shows how things are right now. The card at the top has your name, and a line such as **Your Quark is
working well**. Rows say things like **3 people** or **Up to date**, and a badge marks what needs an admin, such as an
account request that is waiting.

Each section has its own link, so you can bookmark one or send it to someone in your household.

There used to be separate **System** and **Users** pages, and for a short while one called **Quark Admin**. All of it
is in Settings now. The section called **General** is now **Appearance**, **This device**, **Notifications**, and
**Apps** (split from the combined Apps and notifications section in v0.75.0). Old links and bookmarks still work.

---

## Appearance

- **Theme**: **System**, **Light** or **Dark**. It belongs to your account, so it follows you to your other devices.
- **High contrast**: stronger colors and bolder outlines, so text and buttons are easier to see. Saved on this device
  only.
- **Left-handed mode**: moves the menu button and the menu to the right, and floating buttons to the left. Saved on
  this device only.
- **Theme color**: pick a swatch, or drag the hue slider for a color of your own. It belongs to your account on this
  Quark, so it follows you to your other devices. **Use this Quark's default** goes back to the household color.
- **This Quark's default**: admins only. The theme color for everyone who hasn't picked their own.

A new account starts with a copy of the settings of the admin who made or approved it: theme, theme color and
auto-refresh interval. After that the account keeps its own, and the admin's later changes don't reach it.

---

## This device

- **Backend hosts**: the Quarks this app knows about. Add one, edit it, remove it, or tap one to switch to it. See
  [Adding a Quark by name](#adding-a-quark-by-name) below.
- **Phone backup**: in the iPhone and Android apps only. Backs up the photos on this phone to your Quark.
  It starts switched off. See [Phone Backup](/docs/photos/phone-backup).
- **Photos on this device**: in the phone and desktop apps, not in a web browser. Photos you open are kept on the
  device, so they open quickly and without a connection. See [Photos kept on a device](#photos-kept-on-a-device) below.
- **Albums kept on this device**: in the phone and desktop apps. The albums you chose to keep for looking at with no
  connection, each with **Remove**. Also covered [below](#photos-kept-on-a-device).
- **Auto-refresh interval**: how often pages that update themselves, like Health and the drive list, check for new
  numbers. It starts at 15 seconds. You can pick anything from 10 seconds to 5 minutes, or **Disabled**. It belongs to
  your account, like the theme.
- **Demo mode**: Photos shows built-in sample photos and albums instead of your library. The samples come with the app,
  so nothing is fetched from your Quark. Your real files are not affected.
- **This device**: in the apps, not in a web browser. **Remote access on this phone** pauses remote access for this
  phone alone. Pause it **For 1 hour**, **Until I'm back on home Wi‑Fi**, or **Until I turn it back on**. On a Linux
  computer it reads **Remote access on this computer**. The Mac and Windows apps say "Remote access isn't available in
  the desktop app yet. At home, Quark works as usual." in its place. On
  a phone, **Details for support** has a connection test and a report you can copy if you ask us for help.
- **Connection speed**: in the apps, not in a web browser. See
  [Check your connection speed](#check-your-connection-speed) below.

### Check your connection speed

If Quark feels slow somewhere, this shows how well your device reaches it from there.

1. Open **Connection speed** and pick the network you're on: **Home Wi-Fi**, **Other Wi-Fi**, **Mobile data** or **Phone
   hotspot**.
2. Tap **Check this connection**. It takes up to half a minute and uses about 10 MB of data.

Quark says how the device got through, how quickly your Quark answers, and what the speed is good for, such as photos,
music or video. It keeps the last result for each network, so you can compare them. **Copy results** copies a report for
support, with no names, keys or addresses in it.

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

---

## Notifications

Split from **Notifications** and **Apps** in v0.75.0:

- **Notifications**: a switch for each thing the bell can tell you about. Everyone has **New feed articles**, **Calendar
  reminders** and **Quiet hours**, which silences new feed notifications between the times you set. Admins also have
  **No backup yet**, **Backup out of date**, **Camera card connected**, **Backup failed its check**, **Only one admin**,
  and **Activity log** notices. Turning one off affects only you. Other admins still get it.
- **Calendar alerts**: in the iPhone and Android apps only. An alert on this phone when a calendar reminder is due.
- **Morning summary**: in the iPhone and Android apps only. An alert each morning with what's on that day.
- **Chat alerts**: in the iPhone and Android apps, if your account has [Chat](/docs/chat). Includes background sync,
  Android's opt-in **Instant chat alerts** for closed-app delivery, and **Do Not Disturb** to stop them all.

---

## Apps

Organized by feature (since v0.75.0):

- **Calendar opens on**: which view [Calendar](/docs/calendar) starts in, such as **Week** or **Month**. **Automatic**
  shows a list on a phone. Saved on this device only.
- **Remind me before new events**: the reminder a new calendar event starts with, one choice for events with a time and
  one for all-day events. **Also remind me about everyone else's events** adds the rest of the household's.
- **Calendar color**: the color your events are drawn in. An admin can pick a color for each account.
- **Public holidays**: which countries' holidays [Calendar](/docs/calendar) shows, for admins to choose. Everyone has
  their own **Show holidays** switch.
- **Online lyrics**: admins only. Lets [Music](/docs/music) ask an outside service for a song's words. It starts off.
- **Password autofill**: in the Android app. Fills logins from your [Vault](/docs/vault) into websites and other apps.
- **Photo downloads**: **Original** or **Most compatible (JPEG)**. It decides what **Download** saves for an iPhone
  HEIC photo. See [Photo downloads and photo details](#photo-downloads-and-photo-details) below.
- **Photo details in downloads**: two switches, **Remove location from photos I download** and **Also remove camera
  details**. Also covered [below](#photo-downloads-and-photo-details).
- **Chat nickname** moved to **Settings → Account** (under **Profile**) in v0.75.0.
- **Folders in Photos**: which folders [Photos](/docs/photos) shows for your account. See
  [Folders in Photos](#folders-in-photos) below.
- **Looking back**: **Show photos from this day in earlier years**, a row at the top of Photos.
- **Shared library**: admins only. One family photo library that everyone, or the people you choose, can add to. Each
  person's other photos stay private.
- **Photo map**: **Show photos on a map**, and whether the map uses this Quark's own tiles, OpenStreetMap, or a tile
  server of your own. The choice belongs to your account. An admin can also set the default for everyone, and whether
  OpenStreetMap is offered. See [Photos](/docs/photos#locations-and-trips).
- **Music volume leveling**: keeps songs at about the same loudness: **Off**, **Each song**, **Each album** or
  **Automatic**. Saved on this device only.
- **Equalizer**: turns the bass, middle and treble of your music up or down on this device.
- **Import from cloud provider**: a guided import of a download from Google, iCloud, OneDrive and others. See
  [Google Takeout](/docs/files/google-takeout).
- **Storage devices**: a shortcut to your drives, in the **Storage and backups** section. That section is for admins.
  Anyone else who taps it sees "Only an admin can open that page."
- **Import from Google Drive**: copies your Google Drive files onto the Quark, once. Later changes in Google Drive don't
  follow.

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
- **Quark opens on**: the app you land in after signing in. See [below](#choose-the-app-quark-opens-on).
- **Pinned apps**: the apps you want at the top of the drawer. See [below](#pin-apps-to-the-top-of-the-drawer).
- **Two-factor authentication**: off to start. When it's on, signing in with your password also asks for a 6-digit code
  from an authenticator app on your phone. Tap **Set up** to turn it on, or **Disable** to turn it off.
- **Connect a phone**: in a web browser only. It shows a code that your phone's camera scans to sign in to the app as
  you, with nothing to type. Show it only to your own phone. The code works once, and only for two minutes.
- **Change password**: type your current password, then the new one twice. A new password needs at least 8
  characters. You stay signed in on this device. Every other place your account is signed in is signed out, and has to
  sign in again with the new password. If your [vault](/docs/vault) opens with your current password, it opens with
  the new one from then on.
- **New recovery phrase**: makes a new phrase and stops the old one working. Use it if you lost the phrase you wrote
  down. Replace any copy you put away somewhere safe.
- **Sign out**.
- **Sessions**: every place your account is signed in. Sign out one of them, or tap **Sign out everywhere else**.
- **Reading apps & e-readers** and **Music player apps**: passwords for other apps that open your books or play your
  music. Each shows only if your account has that app. See [Books](/docs/books) and [Music](/docs/music).
- **Share links**: the links you made that open a file or folder without signing in. Each shows when it expires, whether
  it has a password, and how many times it was opened. **Extend** gives it more time, and **Remove** stops it at once.
  Admins see everyone's links. You make a link from **Share…** on the file or folder. A folder published as a website
  isn't listed here. See [Sharing without an account](/docs/users#sharing-without-an-account).
- **Users and groups**: admins only. A shortcut to the **People** section. Everyone else sees **Accounts are managed by
  an admin** here instead.
- **Account and data**: set apart at the bottom. It opens a page with **Import from cloud provider** and **Delete
  account**, explained [below](#delete-account-vs-reset-this-quark). **Reset this Quark** is not here. It is at the
  bottom of **Updates and maintenance**.

### Choose the app Quark opens on

Quark opens on Files unless you say otherwise. If you mostly use Chat or Photos, you can land there instead.

1. Go to **Settings → Account** and find **Quark opens on**.
2. Pick an app. The list has only the apps your account can open.

**Automatic** opens the first app you have, in the drawer's order. The choice belongs to your account, so it follows you
to your other devices. A link to a photo or a file still opens where it points.

If an admin later turns that app off for you, Quark opens on the first app you do have. Your choice comes back if the
app does.

### Put the drawer in your own order

Open the drawer and hold an app for about a second, until it lifts. Drag it where you want it and let go. The order
belongs to your account, so your other devices show it too.

### Pin apps to the top of the drawer

With no pins, the drawer lists every app you have. Pin a few, and it shows only the app Quark opens on, then your pinned
apps. Everything else moves under **More apps**.

1. Go to **Settings → Account** and find **Pinned apps**.
2. Turn on the switch beside each app you want at the top.
3. To change the order, drag an app or use its up and down arrows.

On a computer, you can also right-click an app in the drawer and choose **Put first in the menu** or **Remove from the
top**.

Pins belong to your account and follow you to your other devices. Turn them all off to get the full list back.

---

## People, Storage, Health and Jobs

These sections have pages of their own:

- **People**: admins only. Add accounts, answer requests, choose which apps each person can open, and manage groups. See
  [Accounts and Sharing](/docs/users). **Print household sheet** makes one page to keep with your family's papers, with
  no passwords on it. See [Print a household sheet](/docs/users#print-a-household-sheet).
- **Storage and backups**: admins only. Your drives, and how well your files are protected. See
  [Storage and Backups](/docs/system/storage-and-backups).
- **Health**: admins only. How hard the Quark is working, and which features it has the software for. See
  [System](/docs/system#health).
- **Jobs**: everyone. Uploads and other long-running work. See [System](/docs/system#jobs).

---

## Network

Admins only. In the list it's called **Network and remote access**.

- **Connect a device**: your Quark's home address, a code to scan with a phone's camera, and the same link to copy to a
  computer. It also shows the **Quark ID**. If a device ever shows a different ID for your Quark, don't sign in there.
  **Copy a note for your household** copies the address and the ID as a short message you can send.
- **Remote access**: lets your household use Quark away from home, the same way you do on your WiFi. It's off until an
  admin turns it on here. Tap **Set up remote access**, then **Turn on remote access**. It takes about 30 seconds. You
  can turn it off again at any time with the **Your Quark** switch, and that applies to everyone in the household. See
  [Remote Access](/docs/settings/remote-access).
- **Custom domain**: part of remote access. If you own a web address, you can use a name like `home.example.com` for
  your Quark. It works only on devices that already have remote access. It does not put your Quark on the public
  internet.
- **Connected devices**: the browsers and apps that have talked to this Quark, such as "Chrome on macOS" or "Quark app",
  with when each was last active. **Remove from this list** only tidies the list. It doesn't sign the device out, and
  the device shows up again the next time it connects. To sign a device out, use **Sessions** in the Account section.
- **Device name**: the name your Quark goes by on your home network, such as `quark.local`. Not shown on a Quark that
  can't be renamed.
- **SSH access**: a command-line login to the Quark, for people comfortable with a terminal. It's off until an admin
  turns it on. Most households never need it. See [SSH Access](/docs/settings/ssh).

To pause remote access on one phone, use the [This device](#this-device) section. Everyone can do that.

---

## Maintenance

Admins only. In the list it's called **Updates and maintenance**.

### Updates

- **Quark version (installed)**: the version your Quark is running, with **What's in this release**.
- **Automatic updates**: on a Quark device, have Quark download new versions overnight, pick a quiet time, or check for
  one now. It is off until an admin turns it on. When an update has been downloaded, **Restart device** shows on the same
  screen. It turns the whole device off and back on to finish the update.

More on versions and release notes: [Versions and release notes](/docs/settings/versions).

### Keep it running

- **Restart Quark**: turns Quark off and back on. See [Restart Quark](#restart-quark) below.
- **Music library**: **Rescan music library** looks through every drive for music again. Use it if a song is missing
  from [Music](/docs/music). Quark queues the scan, and Music lists what it finds when the scan is done.
- **Offline map**: download or remove the map **Locations** draws. Pick a **Region** and tap **Download map**. The
  region is chosen by name, never from where photos were taken.
- **Display speaker** (since v0.75.0): admins only, shown only on a Quark host that supports it (such as a NixOS display
  kiosk). Pairs, connects, or forgets the Bluetooth speaker your display plays music through. On a kiosk, music pauses
  when the speaker disconnects.

**Reset this Quark** is the last entry, in its own red box. It erases what you tick. Read
[Delete account vs Reset this Quark](#delete-account-vs-reset-this-quark) before you use it.

### Restart Quark

**Restart Quark** turns Quark off and back on, "if something is not working the way it should." Tap it, then **Restart**
to confirm. Quark is unavailable for a few seconds, and anything in progress, like an upload, stops. The section says
**Restarting…**, then **Quark is back.**

If Quark hasn't come back after about a minute and a half, it says "Quark didn't come back after restarting. Check
that it's running on the device, then reload this page."

It only shows on a Quark that something will start again, such as a container set up for it. Anywhere else the button
isn't there.

### When Beta features appears

Sometimes Quark ships a feature in beta. While it does, this section also has **Beta features**, with a switch to turn
each beta on or off for the whole household. Right now nothing is in beta, so it doesn't appear.

Turning a beta off hides it from everyone, but its data is kept. Turning it back on brings everything back. A beta
switch hides a feature; it doesn't lock data away.

---

## About

- The app's version.
- **Help & Support**: **Visit support page** and **Report an issue**. In the phone and desktop apps it also has **View
  app logs**, which shows this device's app log so you can send it to support, save it or copy it. Nothing is sent
  unless you send it. See [App logs](/docs/help/security-guide#app-logs).
- **Terms of Service** and **Privacy Policy**.
- **API Explorer**: "Browse and call this Quark's API as yourself." Any account can open it. It is for the curious: it
  lists the requests your Quark answers, and lets you try one. It acts as you, with your permissions. A request that
  changes something really changes it, so the page asks you to confirm first. Most people never need it.
- **Data & Attributions**: credit for the lens database Photos uses.
- **Software Bill of Materials**: every building block Quark is made from, with its version.

---

## Delete account vs Reset this Quark

They live in different places, because they do very different things. **Delete account** is in **Settings → Account →
Account and data**, and removes one account. **Reset this Quark** is at the bottom of **Settings → Updates and
maintenance**, and can wipe the whole Quark. Read the confirmations carefully.

### Delete account

Anyone can delete their own account. It asks for your password, then deletes your account and signs you out
everywhere. It can't be undone.

- **Your vault goes with your account.** Every login you saved in it is deleted.
- **Your files stay on the Quark.** The folders you owned are handed to the Quark's longest-standing admin.
- **If yours is the only account,** the Quark goes back to first-time setup. Your files are still on it, and whoever
  sets it up next can open them. To erase them too, use **Reset this Quark** instead.
- **The last admin can't leave others stranded.** If you are the only admin and other accounts exist, Quark says:
  "This Quark needs at least one admin. Make someone else an admin first."

To remove someone else's account, an admin uses **Settings → People** instead. See
[Accounts and Sharing](/docs/users#turning-off-and-removing-accounts).

### Reset this Quark

Admins only. Open **Settings → Updates and maintenance**, scroll to the bottom, and tap **Reset this Quark**.

With **Accounts and settings** ticked, it returns the Quark to first-time setup and every account goes, yours
included. Untick that box and every account stays, and the Quark does not go back to setup. It can't be undone.

You choose what to erase:

- **Accounts and settings**: ticked to start. Every account, album, calendar, Google Drive sign-in, chat attachment, and
  setting on this Quark. Every person's vault lives here too, so every saved login goes with it.
- **Stored files**: ticked to start. Every photo and document stored on the Quark itself, plus Trash and caches.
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

- [Accounts and Sharing](/docs/users): admins, members, app access, and sharing
- [Remote Access](/docs/settings/remote-access): using Quark away from home
- [SSH Access](/docs/settings/ssh): the admin's command-line login
- [Versions and release notes](/docs/settings/versions): which version you run and what changed
- [System](/docs/system): Health, Storage and Jobs in detail
- [Vault](/docs/vault): your own saved logins

## Nerd Notes

Checked against quark v0.72.0.

**Section addresses.** Checked against quark v0.73.0. Each section has its own route: `/settings/appearance`,
`/settings/device`, `/settings/apps`, `/settings/account`, `/settings/people`, `/settings/storage`, `/settings/health`,
`/settings/jobs`, `/settings/network`, `/settings/maintenance` and `/settings/about`. A bare `/settings` is the list on
a phone and opens Appearance on a wide window. `/settings/general` opens `/settings/device`. An unknown section goes to
the list. **Account and data** is `/settings/account-and-data`, **Automatic updates** is
`/settings/maintenance/updates`, and the API Explorer is `/settings/api-explorer`; it needs sign-in and is not
admin-only.

**New in v0.74.0.** Read from its source: **Connection speed**, the drawer order, autofill. The rest was checked in the
web app. The drawer order is `drawerOrder` in `PUT /api/v1/settings/me`.

**Network drive.** Since v0.75.0, Settings includes a **Network drive** section with a switch to turn on the WebDAV
server at `/dav/` (for Finder, File Explorer, and Android file apps), device password management (`dav:read` or
`dav:read-write`), and a step-by-step mount guide. The API routes are `PUT /api/v1/settings/network-drive`,
`POST /api/v1/auth/device-passwords`, and `GET /api/v1/webdav/info`. It needs HTTPS, and a file deleted there goes to
Trash.

**Activity log.** Since v0.75.0, every account can review its own sign-in and account activity under **Account**, and
admins have a household **Activity log** recording admin and auth events, with optional bell notices.

**Instance and data directories.** Since v0.75.0, `QUARK_DATA_DIR` (or `--data-dir`) chooses where Quark keeps its
files, keys, and working state; `QUARK_STATE_DIR` (or `--state-dir`) separates per-host certificates and caches when
instances share a data directory; `QUARK_INSTANCE_ID` names the instance (Quark refuses to start if another live
instance uses the same id); and `GET /api/v1/health` returns `instanceId`.

**The live rows.** `GET /api/v1/settings/summary` (since v0.73.0) feeds the card and the rows in one request. Every
signed-in account gets `healthy`, `alerts`, `diskFreeBytes` and `diskTotalBytes`. An admin also gets `pendingRequests`,
`activeUsers`, `protectionLevel`, `updateState` and `stagedVersion`.

**Old addresses.** `/settings/updates` and `/settings/features` open `/settings/maintenance`. `/users` opens
`/settings/people`. `/health`, `/devices` and `/jobs` open Health, Storage and Jobs. `/system/<tab>` and `/admin/<tab>`
open the same section under `/settings`, and a bare `/system` or `/admin` opens Health (`adminAliases` in
`lib/router.dart`).

**Who can open a section.** `adminRoutes` in `lib/router.dart` holds People, Storage, Health, Network and Maintenance. A
member who opens one is sent to the app they land on, with "Only an admin can open that page."

**Opening app and pins.** Both are saved per account with `PUT /api/v1/users/me/landing-app`, which takes `landingApp`,
`pinnedApps` or both. A field left out keeps its value; `null` clears it. Every app named has to be one the account can
open. Whether **More apps** is open is kept on the device.

**Where each setting lives.** High contrast, left-handed mode, the Calendar default view, demo mode, music leveling, the
equalizer, phone backup, the photo cache size and the list of kept albums are stored by the app on the device. Your
theme, theme color, auto-refresh interval, the Docs editor's auto-save and dark page, your photo download choices, your
Photos folders and your disabled notification types are stored on the Quark, per account, behind `GET` /
`PUT /api/v1/settings/me`. A new account, made or approved by an admin, starts with a one-time copy of that admin's
theme, theme color, interval and Docs editor choices; after that it keeps its own. An account the Quark has no settings
for yet uploads the first signed-in device's values. The household default color is stored on the Quark.

**Fields of `/api/v1/settings/me`.** A `PUT` replaces the settings whole, so a field left out goes back to "never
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

The same document holds `notificationQuietHours`, `newEventReminders`, `calendarColor`, `calendarRemindEveryone` and
`lookBackEnabled`.

`photoMapEnabled`, `photoMapTiles` and `photoMapCustomTileUrl` are the **Photo map** choices. They belong to the
account.

**Photo details in downloads.** The app sends the two choices as `stripLocation` and `stripCamera` on
`GET /api/v1/files/download`. The Quark blanks the tags in the copy it sends and marks the answer
`X-Quark-Metadata-Removed: true`. The stored file is never changed. A read with a bearer token and neither parameter
returns the file as stored.

**Photos on this device.** Screen-sized copies get the limit you pick (256 MiB to 4 GiB, 1 GiB to start). Recently
opened originals get a separate 500 MiB. The least recently used go first, and a copy nobody has opened for a year is
dropped. Kept albums have no limit and are never trimmed (`lib/utils/photo_disk_cache_config.dart`).

**Rescan music library.** `POST /api/v1/music/rescan` (admin) answers `202` with a `music_rescan` job.
`GET /api/v1/music/status` reports `trackCount` and, while a scan runs, `scanJobId`.

**API Explorer.** Its list of routes ships inside the app (`lib/generated/api_explorer_registry.g.dart`). It is
generated from the OpenAPI document plus the `/// api:` tags on the app's services. Requests go out as the signed-in
account: the bearer token in the apps, the session cookie on the web. Anything but a `GET` asks to confirm. A response
is cut off at 64 KiB or 10 seconds and marked truncated, so a download or `/api/v1/events` can't hang the page. It adds
no access: a member gets a member's `403`s.

**Names tried when adding a Quark.** A name ending in `.local`, `.lan`, `.home` or `.localdomain`, or with no dot at
all, is stripped to its base and also tried as `<base>.local`, `<base>.lan` and the bare `<base>`. That covers routers
that stack the suffixes, like `quark.local.lan`. An IPv4 or IPv6 address, `localhost`, and any other dotted name are
tried as typed only.

**Password change.** `PUT /api/v1/auth/password` re-checks the current auth key, then swaps in the new one. In the same
transaction it re-wraps the account's chat identity and vault key under the new password, and signs out every other
session of the account. The session that made the change stays signed in. This has been the behavior since v0.53.0.

**Beta features.** `GET /api/v1/settings/features` lists the registered beta flags; `PUT /api/v1/settings/features/:key`
flips one (admin only). In v0.72.0 the registry is empty, so **Beta features** is hidden.

**Delete account and reset.** Both are `DELETE /api/v1/auth/account`, with the password's auth key in the JSON body,
never the URL. Delete account sends `account=true` and nothing else. Reset sends `database`, `files` and `devices`
(admin only; a request selecting none is a `400`). The vault tables reference the account with `ON DELETE CASCADE`, so
deleting an account deletes its vault; a `database` reset drops and re-creates the whole database, every vault
included. `devices=true` reaches only the Quark data directory on drives attached at the time. A reset holds the
database write lock while it runs, then every Quark instance on that install restarts within a few seconds.

**SSH.** Keys are managed under `/api/v1/ssh/*`. The login user is always `quark`, and root can't sign in over SSH.
[SSH Access](/docs/settings/ssh) has the commands.

**Other endpoints.**

| What                             | Endpoint                                                                  |
| -------------------------------- | ------------------------------------------------------------------------- |
| Your settings                    | `GET` / `PUT /api/v1/settings/me`                                         |
| Household default color (admin)  | `PUT /api/v1/settings/theme-color`                                        |
| Settings readable before sign-in | `GET /api/v1/settings/public`                                             |
| Sessions                         | `GET /api/v1/auth/sessions`, `DELETE /api/v1/auth/sessions[/:id]`         |
| Connected devices                | `GET /api/v1/devices`, `DELETE /api/v1/devices/:id` (admin)               |
| Remote access                    | `GET` / `POST` / `DELETE /api/v1/settings/remote-access` (changes: admin) |
| Custom domain (admin)            | `GET` / `PUT` / `DELETE /api/v1/settings/custom-domain`                   |
| Quark ID                         | `GET /api/v1/identity`                                                    |
| Two-factor authentication        | `GET /api/v1/auth/totp`, `POST /api/v1/auth/totp/{setup,verify,disable}`  |
| Device name (admin)              | `GET` / `PUT /api/v1/hostname`                                            |
| Installed version                | `GET /api/v1/version`                                                     |
| Restart Quark (admin)            | `GET` / `POST /api/v1/admin/restart`                                      |
| Display speaker (admin, kiosk)   | `/api/v1/system/bluetooth/*`                                              |
| Software Bill of Materials       | `GET /api/v1/sbom`                                                        |

`GET /api/v1/admin/restart` answers `{"available":bool,"reason":""|"not_supervised"}`. `POST` answers `200`, and the
process exits about two seconds later for its supervisor to start it again. It answers `409` when nothing would start
Quark again, or when a restart is already under way. A container only offers a restart with a restart policy and
`QUARK_RESTART_SUPERVISED=1`. See
[Self-Hosting](/docs/nerd-notes/self-hosting).
