---
title: Things You Should Know (Security Guide)
description: The handful of things every Quark owner should do to keep their files and passwords safe, in plain English
navigation:
  title: Security Guide
  order: 2
---

# Things You Should Know

Quark keeps your files on hardware you own. That is not the same as "impossible to lose." This page is the short list
of things every owner should actually do.

None of it is scary. You have already done most of it for other important things in your life.

## The short version

1. Keep your Quark password and your recovery phrase written down, with your important papers.
2. Turn on two-factor sign-in if you want a stolen password to be useless on its own.
3. Copy the things you can't replace to a backup drive, and keep one copy out of the house.
4. Use WPA2 or WPA3 on your WiFi.
5. Turn on remote access only if your household needs it.
6. Tell someone you trust how to get in if you can't.

The rest of this page explains each one.

---

## Your password and recovery phrase

Each person on your Quark has their own account, with their own password. When the account was made, Quark also showed
a **recovery phrase**: a list of words that lets you set a new password if you forget the old one. You use it from
**Forgot password** on the sign-in screen.

Nobody else can reset your password for you, an admin included. So the phrase matters. Write it on paper and keep it
somewhere safe.

If you lose the paper, or someone else has seen it, make a new phrase while you can still sign in. Open **Settings →
Account**, tap **New recovery phrase**, type your password, and tap **Make phrase**. The old phrase stops working, so
replace every copy of it.

A good password is:

- Long enough to be a phrase rather than a word
- Not the password you use for your bank or your email
- Something you can write down and recognize later

`correct-horse-battery-staple` beats `P@ssw0rd1`. Longer beats clever.

Be sensible rather than paranoid. Quark sits in your house, so the realistic risk is not a stranger with a powerful
computer. It is you forgetting the password. A phrase you will remember, written on a card in your desk drawer, beats a
thirty-character monster you lose in a week.

### Two-factor sign-in

You can have Quark ask for a second thing when you sign in: a 6-digit code from an authenticator app on your phone.
Then someone who learns your password still can't sign in with it. It is off until you turn it on, and each person
chooses for their own account. [Two-factor sign-in](/docs/users#two-factor-sign-in) has the steps.

Know these three things first:

- **Your recovery phrase gets past it.** Resetting your password with the phrase also turns two-factor sign-in off.
  That is how you get back in after losing your phone. It also means anyone holding the phrase can get in, so guard
  the paper as carefully as the password.
- **It covers typing your password.** Devices that are already signed in stay signed in. A phone or a spare screen you
  sign in by scanning a square is not asked for a code, because a device that is already signed in vouches for it.
- **It does not lock your files or your vault.** On a device that is signed in, the vault still opens with your password
  alone, or with your face or fingerprint if you turned that on.

---

## The vault

The [vault](/docs/vault) is where Quark keeps your saved logins. Everyone on your Quark has their own vault, and it opens
with the same password you sign in with. There is no second password to remember.

Your vault is locked on your own phone or computer before anything is saved to the Quark. The Quark only holds the
locked version. Nobody else can open your vault through Quark: not another person in your house, not an admin, and not
us.

The other side of that is simple. If you lose both your password and your recovery phrase, your vault is gone. Nobody
can get it back for you. You can then start a fresh, empty vault with **Start over**.

To keep your vault safe through a forgotten password:

1. Open **Vault** from the app drawer.
2. On **Set up your vault**, type your password, and your recovery phrase into **Recovery phrase (optional)**.
3. Tap **Set up vault**.

Quark checks the phrase before it sets anything up, so a mistyped one is caught right away.

If you skipped the phrase, the vault says **No recovery phrase backup.** while it is open. Tap **Add recovery phrase**
there. Until you do, a forgotten password means a fresh vault.

Changing your password under **Settings → Account → Change password** keeps your vault. It opens with the new password
from then on.

In the iPhone and Android apps, you can choose to open the vault with your face or fingerprint. It is off until you turn
it on, on each phone. The phone then keeps the key to your vault, and releases it only after that check. Anyone whose
face or fingerprint is set up on the phone can open your vault, so don't turn it on for a phone where someone else's is.
Browsers and the desktop apps always ask for the password. See
[Open it with your face or fingerprint](/docs/vault#open-it-with-your-face-or-fingerprint).

One more thing. **Export** saves a copy of your vault as a normal file that anyone can read. If a login has a passkey,
**Export as JSON** includes the passkey's secret key too. Keep that file somewhere safe, and delete it when you are
done with it.

---

## The privacy policy in the app

Quark has its privacy policy built in. Open **Settings → About** and tap **Privacy Policy**. You don't have to be signed
in to read it. The **Terms of Service** page links to it as well, under **Privacy Policy & Security Disclosures**.

Four buttons at the top jump to a part of the page:

- **Overview**: what is stored on your Quark, and what is stored on your phone or computer
- **Permissions**: each permission the phone apps can ask for, what it is for, and when it is used
- **Security**: what an admin can see and what a member can see, and the limits of the chat and vault locks
- **External**: optional features that can contact something other than your Quark

Two settings link straight to the part that explains them. **How Quark uses photo permissions** is with the phone
backup settings, and **Remote access privacy & security** is on the **Remote access** card.

---

## Chat

[Chat](/docs/chat) messages and the files in them are locked on your device before they are sent. Your Quark stores them
without being able to read them. It can still see who is in a channel, who sent a message, and when.
[What stays private](/docs/chat#what-stays-private) has the full list.

Five things are worth knowing:

- **You can check who you are talking to.** Compare a safety number with the other person, face to face or on a call. That
  proves nobody swapped their key. If a key changes later, Quark warns you and stops sharing keys with that person until
  you check. See
  [Check that you are talking to the right person](/docs/chat#check-that-you-are-talking-to-the-right-person).
- **Old messages can delete themselves.** A channel can delete messages after a number of days you pick. It can't reach
  a backup you already made, or a copy someone kept. See [Auto-delete messages](/docs/chat#auto-delete-messages).
- **Anyone using your signed-in phone or computer can read your chat.** Keep a screen lock on.
- **The phone and desktop apps save the messages you open, so you can search them.** They sit in one locked file on that
  device, which opens only while Chat is unlocked there. It never goes to your Quark, and signing out deletes it. A
  browser saves none. See [What your device keeps](/docs/chat#what-your-device-keeps).
- **Alerts on your phone never show a message.** They show only the channel's name, or the names of the people in a
  direct message. Since v0.75.0, Android can deliver alerts while the app is closed using background sync, an opt-in
  foreground service, or an empty wake ping through `https://push.autobutler.org` (which admins can turn off with
  `QUARK_PUSH_RELAY_URL=off`). No message text or sender ever goes through the wake relay.

---

## App logs

The phone and desktop apps keep a small log on your own device: when the app started, and problems it ran into. It helps
someone work out what went wrong. The web app keeps none.

**Nothing is sent on its own,** not even after a crash. To share the log:

1. Open **Settings → About** and tap **View app logs**.
2. Read what is in it. **Show exactly what's in them** lists every line.
3. Tap **Send to support**, **Save to a file**, or **Copy**. **Send to support** opens your device's share menu, and you
   send it yourself with your own email or messaging app. On Linux, use one of the other two.

Before anything is written, and again before you share it, Quark takes out passwords, sign-in codes, file and folder
names, and quoted text such as messages. The address of your Quark stays in. The cleanup works by recognizing what
these things look like, so it could miss something unusual. Look through the lines before you send them.

---

## The 3-2-1 backup rule

Quark stores your files. Quark is also a physical box, and boxes fail, flood, and get stolen.

- **3** copies of anything you would miss
- **2** different kinds of storage, like Quark's drive plus a USB backup drive
- **1** copy that is not in the same building

Quark tells you how you are doing. An admin can open **Settings → Storage and backups**, where a card at the top
rates your files **Unprotected**, **Basic**, or **Protected**, and tells you the next step.

An admin backs up onto a [backup drive](/docs/system/storage-and-backups) in the app, by hand or on a daily, weekly or
monthly schedule. A backup drive at home is still not the copy out of the house. That one is up to you. A drive at a
relative's house that you swap every so often is enough.

A backup drive is locked, which keeps a lost drive private. If your Quark is gone, the drive opens only with your
**Backup Key**, which is 16 words. An admin can see them in the app. Write them down today, and keep the paper away from
both the Quark and the drive. See [Write down your Backup Key](/docs/system/storage-and-backups#write-down-your-backup-key).

There is no backup plan that can save you from _no backup at all._

---

## Physical security

Quark is a small computer holding your files. Treat it like one.

- Keep it indoors, off the floor, somewhere that does not freeze or bake
- Keep it out of casual sight. There's no need to advertise a storage box.
- Do not keep your only backup drive next to Quark. Fire and burglary take pairs.

---

## Network security

Quark is built for your home network. It does not need the internet to do its job.

- Password-protect your WiFi with WPA2 or WPA3.
- Do not hand your WiFi password to people you do not trust.
- Opening Quark does not look up new versions. A Quark device looks for updates only if an admin turns on **Automatic
  updates** or taps **Check for updates**. Automatic updates are off until then.
- An update is downloaded from our release server, which uses an outside content delivery network (CDN). Like any
  download, it shows that network your home's internet address. The request names the kind of device you have. It does
  not include your files, your account, or anyone's name.
- Keep Quark up to date. Updates bring security fixes. [Versions](/docs/settings/versions#turn-on-automatic-updates)
  shows how. The code is public if you want to check any of this.

### Remote access

[Remote access](/docs/settings/remote-access) lets your household reach Quark when you are away from home. It is off
until an admin turns it on in **Settings → Network and remote access**, and an admin can turn it off again at any time.

Remote access is a private connection between your Quark and your own devices. It does not open anything on your
router, and your files are not copied to us. Quark's own sign-in still applies, just as it does at home.

If nobody in your house needs to reach Quark from outside, leave it off. Everything at home works the same either way.

### Links that skip the sign-in

Two kinds of sharing open files to people with no account and no Quark password. Neither exists until an owner of the
file or folder, or an admin, makes one.

- **A share link** downloads one file or folder. Anyone who has the link can use it, and can pass it on. It stops after
  7 days unless you pick another time, and it can have a password. **Never** leaves it open until you remove it.
- **A folder published as a website** can be opened by anyone who can reach your Quark. It has no password and no end
  date, and its address can be guessed from the folder's name.

On an ordinary home setup, "anyone who can reach your Quark" means anyone on your WiFi, visitors included. The links
don't work away from home, even with remote access on. If you put your Quark on the public internet yourself, they are
open to the internet.

Photos marked private are left out of both. HEIC, TIFF and raw photos, videos, and the short video
inside an Android motion photo keep the location they were taken at.

To stay on the safe side:

- Keep the 7-day limit, and add a password for anything personal. Send the password separately.
- Look at **Settings → Account → Share links** now and then, and tap **Remove** on any you no longer need. An admin sees
  everyone's links there.
- Published folders are not in that list. To check one, open **Share…** on the folder and look at **Publish as a
  website**.

There is also a **guest upload link**, which lets people with no account add photos and videos to one album. They can't
see or download anything with it. It has no password and stops after 7 days unless its owner picks another time. Only the
album's owner sees it, in the album's **Guest upload link…** window. See
[Guest upload links](/docs/users#guest-upload-links).

Turning off someone's account does not stop the share links they made. Remove those yourself.
[Sharing without an account](/docs/users#sharing-without-an-account) has the details.

---

## Estate planning

The hard part is not the photos. It is the passwords. Whoever ends up with your Quark password ends up with your files
and every login in your vault. Treat it like a key to the house.

Handle it like any other important document:

1. Write down your Quark username, password, and recovery phrase. Each person in your house should do the same for
   their own account.
   If you use two-factor sign-in, the recovery phrase is what gets them in without your phone.
2. Store them where your will is stored: a fireproof box, a safe deposit box, or with the attorney who holds the will.
3. Tell one person you trust that Quark exists, what is on it, and where those papers are.
4. Print a household sheet. In **Settings → People**, an admin taps **Print household sheet**. It is one page that tells
   your family what the Quark is, how to reach it at home, who can look after it, and what to do first. See
   [What the household sheet says](/docs/users#what-the-household-sheet-says).
5. Make a second person you trust an admin, so the Quark still has someone to look after it. An admin can open everyone's
   files and photos, but not anyone's vault. See [Admins and members](/docs/users#admins-and-members).

The household sheet has no passwords on it, so it doesn't replace the papers in step 1. Keep the two apart. The sheet
is for the family to read. Your recovery phrase belongs in a sealed envelope.

A trusted-contact feature is on the roadmap but not live yet, so paper and a trusted person are the plan for now.

This is not morbid. It is the same reason you leave a spare key with a neighbor.

---

## If you think someone got in

Quark has no API keys or app passwords to hunt down. Getting in means a username and password, plus a code if you
turned on [two-factor sign-in](/docs/users#two-factor-sign-in), or a username and recovery phrase. There are three
exceptions.

- [SSH access](/docs/settings/ssh): if an admin turned it on, anyone holding an allowed key can get in too. Turn it off
  and remove any key you do not recognize.
- A calendar link. If you copied the link under **Sync** in [Calendar](/docs/calendar) into another calendar app,
  that link works like being signed in on the device you copied it from, and anyone holding it can read the
  household calendar. Signing that device out ends it.
- A share link or a published folder. These open one file or folder, not an account. See
  [Links that skip the sign-in](#links-that-skip-the-sign-in).

Then:

1. Open **Settings → Account** and look at the **Sessions** card. It lists everywhere your account is signed in. Tap
   **Sign out everywhere else**. See [Where am I signed in?](/docs/start/getting-started#where-am-i-signed-in).
2. Change your password under **Settings → Account → Change password**. This also signs out every other device on your
   account.
3. If someone may have seen your recovery phrase, tap **New recovery phrase** on the same page. The old one stops
   working.
4. If you are an admin, turn off any account you do not trust with **Disable** in **Settings → People**. That person is
   signed out everywhere. See [Turning off and removing accounts](/docs/users#turning-off-and-removing-accounts).
5. If remote access is on and you are not sure how they got in, turn it off in **Settings → Network and remote access**
   for now.
6. Change your WiFi password if your network was the likely way in.
7. Look through your files for odd deletions, unfamiliar folders, or changes you did not make.
8. Open **Settings → Account → Share links** and remove any link you don't recognize. An admin sees everyone's.

If things look badly wrong, unplug Quark from your router. Nothing reaches it while it is off the network, and that buys
you time to work out what happened.

Guessing a password is slow. After a few wrong tries, Quark refuses that sign-in for a while, even if the next try is
right.

---

## What Quark does not do

To be direct about the limits:

- It does not scan uploads for viruses. It stores what you give it.
- It does not stop someone carrying the box out of your house. Vaults stay locked, but ordinary files on the drive
  could be read by whoever is holding it. A vault export you saved is ordinary too.
- It does not keep your photos only on the Quark. The phone and desktop apps keep copies of photos you have opened,
  so they open quickly. Signing out on that device removes them, and so does **Clear cached photos** under
  **Settings → This device**. Keep a screen lock on your phone.
- It does not protect your vault or chat from an app that has been tampered with. Both stay locked only as long as the
  app you type your password into is honest. In a web browser, that app comes from your Quark, so someone who controls
  the Quark itself could change it. The phone and desktop apps don't come from your Quark.
- It does not make your WiFi password safe to share. Someone on your network can reach Quark's sign-in screen, but
  that is where they stop. Seeing your files still means knowing your password. The exceptions are anything you shared
  with a [link or a published folder](#links-that-skip-the-sign-in).

Knowing the limits helps you decide what to store and how.

## Related

- [Vault](/docs/vault): your saved logins
- [Chat](/docs/chat): messages, safety numbers, and what stays private
- [Storage and Backups](/docs/system/storage-and-backups): backup drives and snapshot backups
- [Remote Access](/docs/settings/remote-access): reaching Quark away from home
- [Accounts and Sharing](/docs/users): admins, members, and turning accounts off
- [SSH](/docs/settings/ssh): the one way in besides signing in

## Nerd Notes

**Sign-in keys.** The app never sends your password. It runs Argon2id over the password and the account's salt (t=3,
m=64 MiB, p=1), then uses HKDF-SHA256 to split that into separate keys: `auth` is sent to sign in, `vault-wrap` wraps the
vault key, and `chat-wrap` wraps the chat identity. The recovery phrase works the same way with `recovery-auth`,
`recovery-vault-wrap` and `recovery-wrap`. The Quark stores the auth key as a SHA-256 hash and compares in constant
time. A body carrying a raw `password` gets **426**. See quark's `docs/auth.md` and `lib/services/account_crypto.dart`.

**Two-factor sign-in.** Since quark v0.71.0, an account can require an RFC 6238 code at `POST /api/v1/auth/login`. The
Quark holds the TOTP secret, because it has to check the code. It is sealed with AES-256-GCM under a key derived from a
secret on the same Quark, so it does not protect against someone who has the whole Quark. It is a check at sign-in and
takes no part in the vault's or chat's encryption. `POST /api/v1/auth/recover` deletes it in the transaction that resets
the password. [Users](/docs/users#nerd-notes) has the routes.

**A new recovery phrase.** Since v0.72.0 any signed-in account can make one from **Settings → Account**
(`PUT /api/v1/auth/recovery-key`). The vault and chat keys are wrapped under the new phrase in the same change. Before
that, the app offered it only to an account whose phrase was short.

**The privacy page.** `/privacy` (`lib/pages/privacy_page.dart`, since v0.71.0) opens with no session, and before a Quark
is added. `/privacy?section=overview`, `permissions`, `security` and `external` jump to a part.

**The vault.** Each account has a random vault key, made in the app. It is stored on the Quark wrapped with
XChaCha20-Poly1305 under the `vault-wrap` key, and also under `recovery-vault-wrap` when the phrase was typed at setup or
the account has had a new phrase since. Entries and folders are `vault_items` rows of ciphertext; the name, URL,
username, password, notes, two-factor secret, passkey and folder all live inside it. Every query in
`sql/queries/vault.sql` is scoped to the caller's `user_id`, so an admin's request cannot reach another account's rows.
The old household vault and its master password are gone (`038_drop_household_vault`). Setup checks the typed password
against the auth key, and the phrase, when there is one, against the account's recovery key, before it stores anything.

- `GET`/`PUT /api/v1/vault/key`: the wrapped key. An account with no vault gets `404 {"error":"this account has no vault
yet"}`.
- `GET`/`POST /api/v1/vault/items`, `GET`/`PUT`/`DELETE /api/v1/vault/items/:id`: ciphertext items.
- `DELETE /api/v1/vault`: **Start over**.
- `PUT /api/v1/auth/password` sends the vault key re-wrapped under the new password, in the same transaction.
- Face or fingerprint unlock (since v0.73.0, iOS and Android, opt-in) keeps the unwrapped vault key in the iOS Keychain,
  or sealed under an Android Keystore key, behind a biometric check. The Quark takes no part in it. See
  [Vault's Nerd Notes](/docs/vault#nerd-notes).
- Exports (`quark_vault.json`, `quark_vault.csv`) are written in the app, in plaintext.
- A snapshot backup stores the vault and chat inside one PostgreSQL dump, `postgres_backup.dump`, in the backup
  drive's encrypted restic repository, with a `.mac` that binds the dump to the Quark that wrote it.

**Chat.** Checked against quark v0.72.0. Channel keys are sealed with X-Wing (X25519 and ML-KEM-768), and each device pins
the public keys it has seen. The search index that phone and desktop apps keep, and phone alerts, were checked against
v0.73.0. [Chat's Nerd Notes](/docs/chat#nerd-notes) has the details.

**App logs.** Checked against quark v0.72.0 (`lib/utils/app_log.dart`). The log is at most 1 MiB: one 512 KiB file and the
one rotated out before it. `redactLogText` runs when an entry is written and again in `AppLog.readForSharing()`, the
only text the app hands out. It replaces credentials with `[redacted]`, quoted text with `"[text]"`, folder paths with
`[path]`, file names with a known extension with `[file]`, and a URL's path after `/api/v1/<area>` with `/[path]`. A
secret with no label, quotes or known extension is not recognized. The shared file is `quark-app-logs.txt`.

**The calendar link.** `GET /api/v1/calendar/ical/url` returns a link to `GET /api/v1/calendar/ical` that carries the
caller's own session token as `?token=`. The other calendar app presents it on every fetch, which keeps that session
alive. Signing the session out ends the subscription. The feed is read-only.

**Share links and published folders.** Checked against quark v0.73.0. `/s/<token>` and `/sites/<slug>/` serve household
files with no session. A link's token is 32 random bytes, and its password is stored as a bcrypt hash.
Published pages run in a browser sandbox, so they can't read a visitor's Quark session. The routes, limits and
status codes are in [Users](/docs/users#nerd-notes).

**Photos marked private are not encrypted.** A photo an account marks private leaves that account's own library,
search, and albums until it types its password again (`POST /api/v1/photos/private/unlock`, open for 10 minutes on
that one session). The file is not changed or locked. Other accounts that can read it, an admin included, still see
it, and it stays in Files by name. Only the vault and chat are locked with your password.

**Photos on a device.** The phone and desktop apps cache photos you open (`PhotoDiskCache`). `logout()` in
`lib/services/auth_service.dart` clears the account's cache on that device. The web app uses the browser's cache.

**Sessions and lockout.** A session lasts 30 days without use, and 90 days at most. `GET /api/v1/auth/sessions` lists
them and `DELETE /api/v1/auth/sessions/:id` signs one out. `PUT /api/v1/auth/password` signs out every other session of
the account in the same transaction (since quark v0.53.0). An admin's **Disable** is
`PUT /api/v1/admin/disable/:username`. After five wrong sign-ins, the next one gets **429** with `Retry-After`. The wait
starts at 30 seconds and doubles with each further miss, up to 15 minutes. HTTP Basic shares the same lockout.

**Outbound contact.** The web app's drawing engine and its fallback fonts are served by the Quark itself
(`web/flutter_bootstrap.js`). Opening the web app does not fetch them from Google or another CDN. That covers the web app
only, not device updates, which are described next. Remote access, while it is on, contacts its provisioning and
coordination service and can use third-party relay servers when a direct connection is not possible. Those relays
see IP addresses and cannot read the traffic. The phone apps turn off the networking library's diagnostic log and
metric upload. The server talks to a networking service on the host and does not run its own node.
[Remote Access](/docs/settings/remote-access) has the details. `X-Forwarded-For` is trusted only from loopback
unless `QUARK_TRUSTED_PROXIES` names another proxy. A photo map set to OpenStreetMap, or to a tile server you name,
fetches map tiles for the area on screen. The default map uses the offline tiles stored on the Quark.

**Device updates.** On a Quark device, a scheduled or manual update check fetches a signed manifest and signed system
files from `quark.releases.autobutler.org`, which is served by DigitalOcean's Spaces CDN. The manifest's address names the
board, such as `odroidn2`. The update script adds no account, device ID or file details to its requests
(`nix/modules/ota.nix`). DigitalOcean can see the IP address, the time, and which files were requested. Automatic updates
are off by default (`GetAutoUpdate` in `pkg/util/settingsutil`), and with them off nothing is fetched until an admin asks
for a check. A container never runs this: it is updated by pulling a new image.
[Versions](/docs/settings/versions#nerd-notes) has the signature and rollback details. Checked against the quark v0.72.0
source.

**Backups.** The protection card in **Settings → Storage and backups** reads `GET /api/v1/storage/protection`. A backup
drive opens with `restic.key` or the Backup Key, both kept in the Quark's data directory and never in a snapshot or a
bundle. See [The keys to a backup drive](/docs/system/storage-and-backups#the-keys-to-a-backup-drive).
