---
title: SSH Access
description: How an admin turns on a command-line sign-in from the home network, and what that gives away
navigation:
  title: SSH Access
  order: 3
---

# SSH Access

SSH access lets an admin sign in to the Quark itself, from a computer on the home network, and run commands there. Most
households never need it. It is off until an admin turns it on, and only admins can see the setting.

Remote access is how you open the Quark app when you are away from home. SSH access is a separate sign-in to the
machine. Remote access does not include it. [Remote Access](/docs/settings/remote-access) covers the app.

## What it gives away

Treat SSH access like handing someone the keys to the Quark.

- **One account, by key only.** The sign-in is the `quark` account, and it takes an SSH key. There is no password to set
  or guess. The root account cannot sign in this way.
- **The same account Quark runs as.** Whoever signs in can read the files Quark keeps, for every account. Each account
  has its own vault. That vault opens with the password the account uses to sign in. This sign-in does not open it.
- **A few actions on the machine.** The account can mount and unmount drives, turn this sign-in on and off, rename the
  Quark, read drive health, and start an update.
- **Your home network.** Remote access does not carry this sign-in. Leave it on the network the Quark is already on.

## How to use it

1. Open **Settings → Network** and scroll to **SSH access**. It sits below **Connected devices**, and below **Device
   name** when that is shown. Only admins see it.
2. Under **Allowed keys**, choose **Add key** and paste a public key. Never paste a private key. The key is listed with
   its fingerprint. An empty list names the kind of file to copy from.
3. Turn on the **SSH access** switch. Quark asks you to confirm. The warning says that anyone on your network with an
   allowed key can sign in and run commands. Choose **Turn on**.
4. From a computer on the same network that has the matching private key, sign in as `quark`. Nerd Notes has the
   command, including what to use if you renamed the Quark.
5. Turn the switch off when you are done. Your keys stay on the list for next time.

It takes both a key and the switch. A key with the switch off lets nobody in, and so does the switch with no key.

To take a key away, choose **Remove key** next to it. Quark asks **Remove key?**. Choose **Remove**. You can do that
whether the switch is on or off.

If you used a login password on an older version, add a key instead. The page no longer has a password to set.

## If something goes wrong

In place of the switch, **SSH access** can say it can't be managed. The exact sentences are in Nerd Notes. In short, one
of these is true:

- The Quark is not running Linux.
- Quark is not running as a system service.
- The `quark` account is not allowed to sign in on that machine.
- Quark is set up to run as several copies at once, so whoever runs the servers manages access to them.

In a container, expect one of those messages. Use your container platform's own shell instead.

If the switch is on and your computer is refused, check that the key on the list matches the one your computer is using.
There is no password to fall back on.

## Related

- [Remote Access](/docs/settings/remote-access): opening the app away from home
- [Security Guide](/docs/help/security-guide): what to check if you think someone got in
- [Vault](/docs/vault): each account's vault
- [Self-Hosting](/docs/nerd-notes/self-hosting): running Quark in a container
- [Nerd Notes](/docs/nerd-notes): how Quark runs on the box

## Nerd Notes

Checked against the quark v0.72.0 source: the switch, the dialogs, the unavailable messages in
`lib/utils/error_text.dart`, the routes in `internal/system/ssh.go`, and the device image in
`nix/modules/appliance.nix`.

**The switch and the warning.** The switch title is **SSH access**. The subtitle is "Sign in to this Quark as quark
over SSH, on port 22". The dialog title is **Turn on SSH access?** and the message is:

> Anyone on your network with an allowed key can sign in to this Quark as quark and run commands on it. Turn it off
> when you are done.

The confirm button is **Turn on**.

**How you sign in.** From a computer that can reach the Quark, run `ssh quark@quark.local`. If an admin renamed the
Quark under **Device name**, use that hostname. sshd listens on port 22. The access rules on AutoButler's coordination
server do not let remote access reach that port, and Quark does not open a port on your router. Do not forward port 22
yourself.

**Keys only.** On a Quark device, sshd runs with `PasswordAuthentication` and `KbdInteractiveAuthentication` off,
`PermitRootLogin no`, and `AllowUsers quark`. The image sets no password for `quark` or `root`, so a keyboard and
monitor give no way in either.

**Adding and removing keys.** Paste one OpenSSH public key, such as the contents of `~/.ssh/id_ed25519.pub`. The empty
list says "No keys yet. Add a public key, such as the contents of id_ed25519.pub." Options such as `command=` are
dropped. Keys are stored at `/var/lib/quark/.ssh/authorized_keys`, the only file sshd reads keys from. The dialog for
removing a key names its fingerprint and says it will no longer be able to sign in.

**What the switch does.** Quark asks systemd over D-Bus to start or stop `sshd.service`. It also writes or removes
`/var/lib/quark/ssh-enabled`, and sshd only starts when that file exists, so the choice survives a restart. The firewall
rule for port 22 is part of the image and does not change with the switch. While the switch is off, nothing listens on
that port.

**What the account may do as root.** There is no sudo rule for `quark`. The image's polkit rules let the account do
these things through system services:

- mount and unmount drives, and read or test drive health (`udisks2`)
- set the hostname (`hostname1`)
- start and stop `sshd.service`
- start and stop `quark-ota-update.service`, which fetches a signed device update (`nix/modules/ota.nix`)

The account may also manage the host's remote access service.

**The vault.** Each account has its own vault, and it opens with the password that account uses to sign in. The
household vault is gone, and there is no master password. Items are ciphertext in the main database, and a query is
scoped to that account. Someone with the database, including this SSH login, reads ciphertext. Unlocking happens in
the app. A wrong password fails on the device and sends nothing. `POST /api/v0/vault/unlock` is gone.
[Vault](/docs/vault#nerd-notes) has the wraps and the routes.

**When Settings can't manage it.** `GET /api/v0/ssh/status` is admin-only. When `available` is false, `reason` is one
of these, and the app shows that sentence (`sshUnavailable` in `lib/utils/error_text.dart`):

- `unsupported_os`: "SSH access can only be managed on a Quark running Linux."
- `not_service`: "Quark isn't running as a systemd service, so SSH access can't be managed here."
- `no_login_shell`: "The quark account doesn't have a login shell configured."
- `multi_instance`: "SSH access is unavailable in multi-instance mode. Manage host access through your infrastructure."

Anything else shows "SSH access can't be managed on this Quark."

**In a container.** The published image `ghcr.io/autobutler-org/quark` has no SSH server and no sudo. Its `quark` user
has home `/var/lib/quark` and shell `/usr/sbin/nologin`. Use the container platform's shell.
[Self-Hosting](/docs/nerd-notes/self-hosting#in-a-container) covers the image.

**Routes.** All of these are admin-only, under `/api/v0`. An unknown `/api/v0/...` path can answer 200 with the web
app's HTML, so check `Content-Type` before you trust a 200.

- `GET /ssh/status` reports `available`, `reason`, `enabled`, and `keys`.
- `PUT /ssh/enabled` takes `{"enabled": true}` or `{"enabled": false}`.
- `POST /ssh/keys` takes `{"key": "<one public key line>"}`. A key that is not an OpenSSH public key is 400. A
  duplicate is 409.
- `DELETE /ssh/keys?fingerprint=SHA256:...` removes one key. The fingerprint is a query parameter because it can
  contain a slash. An unknown fingerprint is 404.

There is no password route. A change while SSH cannot be managed is 409, "SSH access can't be managed on this Quark", or
in multi-instance mode "SSH access is unavailable in multi-instance mode; manage host access through your
infrastructure".
