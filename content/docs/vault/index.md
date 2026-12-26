---
title: Vault
description: Keep your own passwords on your Quark, opened with the password you already sign in with
navigation:
  title: Vault
  order: 1
---

# Vault

The vault is where you keep logins you would rather not memorize. Each person on your Quark has their own. Yours opens
with the password you already use to sign in. There is no second password, and there is no vault shared by the
household. On a phone, you can also choose to open it with your face or fingerprint.

Quark locks each login on your phone or computer before it saves anything. Your Quark keeps only that locked copy,
and nobody else, an admin included, can open it through Quark. [Good to know](#good-to-know) says what that promise
rests on.

You can open the vault whenever you are signed in. At home, that is your own WiFi. Away from home, it is the same vault
over remote access, once an admin has turned that on in **Settings → Network and remote access**.

## How to use it

![The Set up your vault screen, with a Password box, an optional Recovery phrase box and a Set up vault button.](/assets/docs/vault.webp)

### Set it up

1. Open **Vault** from the app drawer.
2. The first time, the page says **Set up your vault**. Type the password you sign in with.
3. To keep this vault if you forget that password, type your account recovery phrase in **Recovery phrase (optional)**.
   Leave the field empty if you do not have the phrase in front of you. You can add it later.
4. Tap **Set up vault**.

You land on an empty list that says **No passwords yet**.

If the password is not the one you sign in with, Quark says "That isn't your account password. The vault opens with the
password you sign in with." Nothing is set up. If the phrase is wrong, Quark says "That isn't your account's recovery
phrase. Nothing was changed."

If you left the phrase out, the open vault says **No recovery phrase backup.** Tap **Add recovery phrase**, type your
password and the phrase, and tap **Save**. The note goes away.

### Open it later

The page says **Your vault is locked**. Type the same sign-in password and tap **Unlock**.

A wrong password is checked on your device. Quark says "That password doesn't unlock your vault." The list stays
hidden.

Once it is open, it stays open while you move around Quark. It locks after 15 minutes without using it, when you tap
**Lock vault**, and when you sign out. Locking forgets the open copy on this device. The locked copy on your Quark is
left as it was.

### Open it with your face or fingerprint

In the iPhone and Android apps, you can open the vault with your face or fingerprint. It is off until you turn it on,
and you turn it on separately on each phone. Browsers and the desktop apps always ask for the password.

1. Set up or unlock the vault with your password.
2. The vault says "Unlock your vault with your face or fingerprint on this device." Tap **Turn on**. **Not now** leaves
   it off.
3. If the phone asks, confirm with your face or fingerprint.

If you don't see that line, open **More** in the top bar and choose **Turn on face or fingerprint unlock**. On a
tablet, it is in the **Manage** menu, or a **Biometric unlock** button in the bar. If it isn't there, the phone has no
face or fingerprint set up that Quark can use. An Android phone needs Android 10 or newer, and some Android phones have
a face unlock that isn't secure enough to count.

From then on, the phone asks for your face or fingerprint when you open **Vault**. If the vault has just locked, tap
**Unlock**. **Use password instead** is always there.

Before you turn it on, know this:

- **Anyone whose face or fingerprint is set up on that phone can open your vault.** If someone else's is, leave this
  off, or remove theirs first.
- **It keeps the key to your vault on that phone.** The phone's own security keeps the key locked, and releases it only
  after a face or fingerprint check. The phone's passcode alone won't open the vault. The key is not sent to your Quark.
- **It doesn't replace your password.** You still need the password to sign in, and you still need your recovery phrase
  if you forget it.
- **Changing your password doesn't turn it off** on the phone where you change it.

Quark asks for your password again if a face or fingerprint is added to the phone or removed from it. It says "Your
fingerprints or face changed, so unlock with your password once." The same happens if you start your vault over on
another device. After that, turn it on again if you want it.

To stop using it, go back to the same place and choose **Turn off face or fingerprint unlock**. That deletes the key from
the phone. So does signing out, or removing the Quark from the app.

### Where the buttons are

- **On a wide window**, a second bar under the top bar holds **New entry**, **New folder**, **Import** and **Export**.
- **On a narrower window**, those four are in one menu called **Manage**.
- **On a phone**, tap the **+** button. A sheet titled **Add to your vault** offers **New entry**, **New folder** and
  **Import**. **Export** is under **More** in the top bar.

**Lock vault** stays in the top bar at every size. The steps below name each button. On a narrower window or a phone,
open **Manage**, **+** or **More** first.

### Add a login

1. Tap **New entry**.
2. Fill in **Name**. That is the only required field. **Website**, **Username or email**, **Password**, **Two-factor
   secret**, and **Notes** are there when you want them.
3. Tap **Generate password** if you want a random password filled in for you.
4. Tap **Save**.

Open a login to read it. The password stays hidden until you tap **Show password**. **Username**, **Password**, and
**Website** each have a copy button.

On an Android phone, Quark can [fill these in for you](#fill-in-passwords-on-android). Everywhere else, copy what you
need from the login.

A two-factor secret is stored with the login. The details say **Two-factor** is **Set up**. Quark does not show the
changing codes. Keep using the authenticator app that does. This is for your logins on other websites. To have Quark
itself ask for a code when you sign in, see [Two-factor sign-in](/docs/users#two-factor-sign-in).

Tap **Edit entry** to change a login, or **Delete entry** to remove it. Deleting asks first. The login is removed from
your vault on every device, and this cannot be undone.

Each login in the list also has a ⋮ menu with **Copy password**, **Copy username**, **Edit** and **Delete**, so you
can copy a password without opening the login.

### Fill in passwords on Android

On an Android phone, Quark can fill your saved logins into websites and other apps. You need Android 10 or newer, the
Quark app, and [face or fingerprint unlock](#open-it-with-your-face-or-fingerprint) turned on.

It arrived in v0.74.0, and Quark's own notes say it still needs testing on a real phone. Try it with one login first.

1. In Quark, open **Settings → Apps and notifications** and find **Password autofill**.
2. Tap **Autofill passwords**. In the list Android shows, choose **Quark**.
3. Go to a website whose login is in your vault, and tap its username or password box.
4. Tap **Unlock Quark**, check the name of the site, and confirm with your face or fingerprint.

It works in Chrome, Firefox, Brave, Samsung Internet, Edge, DuckDuckGo, and Vivaldi, and with no connection too.

**In another app.** The first time, search for the login and tap it. **Use and remember** links it to that app for next
time, and **Just this once** doesn't. To remove a link, open the login in your vault and tap **Unlink** under **Linked
Android apps**.

**Saving a new login.** When you sign in somewhere new, Android can ask whether to save the password. Tap **Save**, then
**Unlock and save**. Quark can't change a password it already has this way. For that, edit the login in the vault.

**Turning it off.** Tap **Autofill passwords** again and choose **None**. Signing out of Quark, or turning off face or
fingerprint unlock, stops it too.

On iPhone and iPad this isn't available yet.

### Passkeys

A passkey is a way to sign in to a website without typing a password. The vault can hold one, by itself or together
with a login. The Quark app does not make passkeys, and it does not sign you in to websites with them. Today one gets
into your vault when you import a Quark JSON export that has it.

A login with a passkey shows a **Passkey** badge in the list. Open it to see the website it is for, listed as **Relying
party**, the account name, and the day it was made. The secret part is never shown. You can still edit the login's name,
notes, and other fields. The passkey stays as it was.

### Folders and search

Tap **New folder**, type a name, and tap **Create**. Folders appear as chips above the list. Tap a chip to see only
that folder, or **All** to see every login.

With a folder selected, **Delete folder** removes the folder on every device and keeps the logins, filed in no folder.

The search box reads **Search the vault**. It matches the name, the site, or the username, and a passkey's website and
account name. A search that finds nothing
says **No matching entries**. The search stays on your device.

The **Folder** field shows up on a login once you have at least one folder.

## Bring logins in, and take a copy out

Tap **Import** and choose a JSON or CSV file. Quark reads:

- A Quark vault export
- A Bitwarden CSV
- A Proton Pass CSV. Logins come in. Notes, aliases, cards, and identities are left out, and Quark tells you how
  many.
- A Google Password Manager CSV, or another manager's CSV with the usual columns

A login already in the vault, with the same name and the same site, is skipped. It is not copied again, and it is not
overwritten. Quark tells you how many it added, how many it skipped, and how many it left out. A file over 10 MB is
refused.

Tap **Export**, then **Export as JSON** or **Export as CSV**. Only the JSON file includes passkeys. A CSV leaves them
out without saying so.

An export is an ordinary file. It is not locked, and anyone who has the file can read every login in it. Keep it
somewhere safe, and delete it when you are done with it.

A backup onto a backup drive copies every account's vault too, still locked. A vault in that copy stays locked under
that account's password at the time of the backup, and its recovery phrase if it had one. Nobody sets a separate
password for the backup. An admin can bring the vaults back with **Restore vaults** on the backup drive. See
[Storage and Backups](/docs/system/storage-and-backups).

## If something goes wrong

**You changed your password.** Open **Settings → Account** and tap **Change password**. The vault stays when that
password still opens it, and from then on it opens with the new password.

**You forgot your password.** On the sign-in screen, tap **Forgot password?** and use your recovery phrase to choose a
new one.

- If you typed that phrase when you set the vault up, or added it later, the vault comes with you. Unlock it with the
  new password. The same is true when you made a new recovery phrase while the old password still opened the vault.
- If the vault never had the phrase, it does not come with you. You can sign in, and the old vault stays locked. Tap
  **Start over** to delete it and set up a fresh one.

**The password you sign in with no longer opens the vault.** On the locked page, tap **Start over**. The dialog is
titled **Delete your vault?** and it says:

> Every saved login is deleted, on every device, and nobody can get them back. Do this only if your password no longer
> opens the vault, then set up a new one.

Type the password you sign in with now, then tap **Delete vault**. **Cancel** leaves the vault as it was. A wrong
password deletes nothing. Quark says "That password isn't right. Nothing was deleted."

After that, the page says **Set up your vault** again. Your other signed-in devices show that too.

**You lost both your password and your recovery phrase.** Start over lives on the locked vault page, so you have to be
signed in to use it. Without the password and without the phrase, you cannot sign in, and the vault stays locked.
There is no admin recovery. The logins stay locked on your Quark.

**Quark says "Your vault looks older than it was."** This device remembers how your vault looked last time, and your
Quark has just sent an earlier version of it. The usual reason is that someone restored your Quark from a backup.

- If that's what happened, tap **Keep this version** and carry on.
- If nobody restored anything, don't tap it. Tap **Refresh**, and ask whoever looks after your Quark what changed.

"Your vault was replaced with a different one" is much the same. If you started your vault over on another device, tap
**Use this vault**. Quark also warns you when single entries are missing, or aren't what was saved.

Until you choose, saving and password autofill are paused. You can still read, copy, and export your logins.

**Autofill offers nothing.** Open Quark and unlock your vault once, and check that face or fingerprint unlock is on. If
it says "No saved login" for a site, check the **Website** on that login.

## Good to know

- Every account has a vault, whether or not you are an admin. You see only yours.
- The protection rests on the app you type your password into. In a web browser, that app is sent to you by your
  Quark, so someone who controls the Quark itself could change it to capture your password. The phone and desktop apps
  don't come from your Quark.
- If you turn on [face or fingerprint unlock](#open-it-with-your-face-or-fingerprint), the vault on that phone is also
  only as safe as the phone, and the faces and fingerprints set up on it.
- The Quark app fills passwords into websites and apps on Android only.
- If you use autofill, a locked copy of your logins stays on that phone, so it works with no connection.
- The locked copy stays on your Quark. This is not a password product running on our servers.

## Related

- [Security Guide](/docs/help/security-guide): your password, your recovery phrase, and backups
- [Remote access](/docs/settings/remote-access): reaching your Quark when you are away from home
- [Storage and Backups](/docs/system/storage-and-backups): snapshot copies of the locked vault
- [Getting Started](/docs/start/getting-started): the first evening with a new Quark

## Nerd Notes

Checked against quark v0.72.0. Face or fingerprint unlock was checked against v0.73.0, and Android autofill and the
older-vault check against v0.74.0, by reading the source. Autofill was not tried on a phone. How the
vault is encrypted and stored on the Quark is the same as in v0.56.2.

The household vault, one master password shared by every account, is gone. Migration `038_drop_household_vault` drops
it. Migration `037_per_account_vault` is the model below. There is no master password.

**Where a vault lives.** The app makes a random 32-byte key (`AccountCrypto.generateVaultKey` in
`lib/services/account_crypto.dart`). The Quark stores that key only wrapped, in `vault_keys`, and stores each item as
ciphertext in `vault_items`. Both tables are in the main database. The vault does not sit on a storage device, and it
does not wait for a drive. An entry and a folder are both items. The name, URL, username, password, notes, two-factor
secret, passkey, match mode, and folder are inside the ciphertext. No column describes the contents.

**How a password opens it.** One Argon2id run over the login password and the account's auth salt is split with
HKDF-SHA256. The info `vault-wrap` is the key that wraps the vault key. The recovery phrase uses `recovery-vault-wrap`.
Each item is XChaCha20-Poly1305 under the vault key, with a fresh nonce. The password itself is never sent. Setup sends
the password's auth key, and the Quark checks it before storing anything, so the wrap is always under the login
password. A wrong unlock password fails on the device and sends nothing.

A phrase typed at setup is checked against the account's stored recovery key before anything is written. A vault set up
with the phrase field empty has no phrase wrap. It gains one from **Add recovery phrase**, or when the account is next
given a recovery phrase (`PUT /api/v0/auth/recovery-key`) and the login password still opens the key. Until then,
`POST /api/v0/auth/recover` cannot carry the vault.

**A password change does not copy a weaker wrap.** `lib/services/auth_service.dart` opens the key with the current
password and sends it back wrapped under the new one. The Argon2id cost is the stored cost raised to
`KdfParams.standard` where the stored cost is lower (`atLeast`, #3648, in the app since v0.55.1). The phrase wrap is
kept as stored. The items are not rewritten. If the current password does not open the key, no new wrap is sent, and
the vault stays under the password it was made with. The same re-wrap is `vaultKey` on `PUT /api/v0/auth/password`,
`PUT /api/v0/auth/recovery-key`, and `POST /api/v0/auth/recover`.

**Passkeys.** A passkey is an optional `passkey` object in an entry's plaintext (since v0.71.0): the relying party ID,
the credential ID, the user handle, and the private key as PKCS#8. The Quark never sees a relying party ID, so it cannot
tell which sites you have passkeys for. The app keeps the object when you edit the entry, and shows the relying party,
user, algorithm, creation date, and a **Synced** badge. It has no way to create a passkey or answer a site's request for
one. The format is in quark's `docs/architecture/vault-passkeys.md`.

**Match mode.** An entry can carry a `matchMode`, which tells a browser extension which pages the login belongs to
(since v0.71.0). It is `baseDomain` (the default: same registrable domain), `host`, `origin` (scheme, host, and port),
`startsWith`, or `never`. The app has no control for it. It keeps the value when you edit the entry, and neither export
format includes it.

**Who can read a row.** Every query in `sql/queries/vault.sql` is scoped to the caller's `user_id`. Another account's
item reads as not found, for an admin too. `vault_changed` goes only to that account's sessions.

Someone with the database, or with a snapshot, reads ciphertext. An app that has been tampered with can still see the
password as it is typed. Quark's `docs/chat-security.md` states that limit for the vault: "a malicious running Quark,
or the web app it serves, can still capture the password." In a browser the code doing the crypto is served by the
Quark, so only the native apps are outside its reach. The same document notes that a compromised Quark can claim an
account is `legacy` and be sent the raw password at that sign-in.

**Idle lock.** `VaultConfig.autoLockAfter` in `lib/utils/vault_config.dart` is 15 minutes. Lock, that idle time, and
sign-out drop the key and the decrypted items from memory. Lock and the idle time leave a key kept for face or
fingerprint unlock in place. Sign-out deletes it.

**Face or fingerprint unlock.** Opt-in, per account and per device, on iOS and Android only (since v0.73.0,
quark #5291). It caches the unwrapped 32-byte vault key on the phone, over the `org.autobutler/vault_keystore` channel
(`lib/services/vault_biometric_keystore.dart`). Nothing changes on the Quark: no route, no new wrap, and the server still
holds only ciphertext and wrapped keys.

- **iOS:** a Keychain item with `kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly` and `.biometryCurrentSet`. It does not
  sync through iCloud Keychain, is not in backups, and is removed if the device passcode is turned off. There is no
  passcode fallback. The first launch after a fresh install clears any item an earlier install left.
- **Android:** the key is sealed with an AES-256-GCM key in the Android Keystore, and the sealed file sits in the app's
  no-backup directory. The Keystore key needs a `BIOMETRIC_STRONG` check for every use, must be hardware-backed, and
  uses StrongBox where the phone has it. It needs Android 10 (API 29).
- **Enrollment changes:** adding or removing a face or fingerprint invalidates the cached key on both, and the app
  deletes it.
- **Stale keys:** a 16-byte keyed BLAKE2b fingerprint of the vault key is kept beside it
  (`AccountCrypto.vaultKeyFingerprint`, over `quark-vault-key-fingerprint-v1`). A key that doesn't match its fingerprint,
  or that opens none of the account's items, is deleted, and the app asks for the password.
- **Password changes:** a password change re-wraps the same vault key, so a cached key keeps working on the phone that
  made the change. **Start over** makes a new key.
- **In memory:** `AccountCrypto.importVaultKey` copies the key into a libsodium `SecureKey` and zeroes the buffer it came
  in.
- **Restored vaults:** a vault restored from a backup, and not opened since, takes the passwords first.

**Android autofill.** A system autofill service, for API 29 and up (since v0.74.0). It opens an encrypted copy of the
vault kept on the phone with the same biometric-bound key as face or fingerprint unlock. A browser is trusted to name a
website only when its signing certificate matches a list in the app. Another app is matched by its signing certificate,
or by the website's own `/.well-known/assetlinks.json`, which the phone fetches from the site directly. The iOS
extension's code is in the repository but isn't part of the iOS app yet. Quark's `docs/architecture/native-autofill.md`
lists what is left.

**Older-vault check.** Encryption alone can't show that a Quark has sent an old copy. So the app keeps a record of the
vault's version and contents beside it, sealed with a key only your devices have, and each device remembers the last
version it saw (since v0.74.0). A lower version, a missing or changed item, or a different vault pauses writes and
autofill, and leaves reading and export alone.

**Layout.** `lib/widgets/vault/vault_bar_bottom.dart` is the second bar. Below `QuarkAppBarBottom.collapseBreakpoint`,
860 px, it collapses into the **Manage** menu. On a phone-width bar the page drops it for the `+` button
(`vault_create_sheet.dart`) and a **More** menu that holds Export (`vault_export_menu.dart`).

**Routes.** Each route below acts on the signed-in account and none of them are admin-only. An unknown `/api/v0/...`
path can answer 200 with the web app's HTML, so check `Content-Type` before trusting a 200.

- `GET /api/v0/vault/key` returns the wrapped key. No vault yet is 404 with
  `{"error":"this account has no vault yet"}`.
- `PUT /api/v0/vault/key` stores the first key. The body carries the auth key as `password`, plus the wraps. A wrong
  auth key is 403, a raw password is 426, and an account that already has a vault is 409. An optional `recoveryKey` is
  checked against the account's, and a wrong one is 403. Nothing is stored on 403 or 426.
- `GET /api/v0/vault/items` returns that account's ciphertext. An account with no items gets `[]`.
- `POST /api/v0/vault/items` and `GET`, `PUT`, and `DELETE /api/v0/vault/items/:id` are one ciphertext item. `GET`,
  `POST`, and `PUT` answer with an `ETag`. A `PUT` with an `If-Match` that no longer matches is 412 and changes nothing,
  so two devices cannot silently overwrite each other. Without `If-Match`, a `PUT` replaces the item (since v0.71.0).
- `DELETE /api/v0/vault` is **Start over**. The body must include `password` (the auth key). A wrong key, or a JSON
  body with no `password`, is 403 `incorrect password` and nothing is deleted. No body, or a body that is not JSON, is
  400 `password is required`. A raw password is 426, and a body over 1 KiB is 413. The right key answers 204, and so
  does an account with no vault. It shares the sign-in rate limit, so a session alone cannot wipe a vault (v0.55.1,
  quark #3653). The dialog title is **Delete your vault?**.
- `POST /api/v0/auth/recover/vault-key` fetches the wrapped key during recovery and needs no session. No vault is 404.
- `POST /api/v0/vault/unlock` and `POST /api/v0/vault/import-backup` are gone.

**Import and export.** The app writes the export from the unlocked vault. It is plaintext. JSON is `quark_vault.json`,
with `entries` and `folders`, and includes each passkey with its private key. CSV is `quark_vault.csv`, with the header
`name,url,username,password,notes,totp_secret,folder`. Import recognizes JSON by its first character, Bitwarden and
Proton Pass by their CSV headers, and any other CSV, including Google Password Manager, by its column names. A file
over 10 MiB (`VaultConfig.maxImportBytes` in `lib/utils/vault_config.dart`) is refused. The app's own sentence says
10 MB. A duplicate is the same name and URL host, ignoring case. Proton Pass notes, aliases, and cards are counted as
left out, not as errors. A generic CSV does not take a two-factor column. Bitwarden and Proton Pass do. The details
view shows **Set up** for a stored seed and does not derive codes.

**Backups.** A snapshot holds `vault_keys` and `vault_items` as they are, inside the PostgreSQL dump
`postgres_backup.dump`, and asks for no vault password. A `.mac` beside the dump binds it to the Quark that wrote it. An
older `vault_backup.db`, the household vault, is not read. Nothing in the vault
routes checks where the request came from, so remote access reaches the same vault once the account is signed in.
