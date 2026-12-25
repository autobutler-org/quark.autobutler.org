---
title: Remote Access
description: Use Quark away from home, the same way you do on your WiFi, once an admin turns it on in Settings
navigation:
  title: Remote Access
  order: 2
---

# Remote Access

## Can I reach Quark away from home?

Yes, with the iPhone and Android apps, once an admin turns remote access on.

Remote access lets your household use Quark when you are away from home: on mobile data, at a friend's house, or on a
trip. Once a phone is set up, the app works away from home the way it does on your WiFi. Your files stay on your drive
at home.

It is off until an admin turns it on. One switch covers the whole household. You don't change anything on your router,
and there is no extra account, subscription or software to install.

At home, the app still talks to your Quark directly. Remote access is only used when you are away.

## How to use it

![Settings, Network and remote access. The Remote access card reads Off and has a Set up remote access button.](/assets/docs/network.webp)

### Turn it on (admins)

1. Open **Settings → Network and remote access**.
2. On the **Remote access** card, tap **Set up remote access**.
3. Read the sheet, then tap **Turn on remote access**. **Not now** leaves it off.
4. Wait about 30 seconds. The sheet ticks off **Preparing a private connection** and **Connecting your Quark**, then
   says **Remote access is on**. Tap **Done**.

You can close the sheet early. Setup keeps going on your Quark. The card shows **Connecting…**, then **On**, with the
line **Reachable away from home**.

### Use it on your phone

Remote access works in the iPhone and Android apps.

1. Set up each phone on your home WiFi. After remote access is on, open the Quark app on that phone while you are at
   home, and sign in.
2. Check **Settings → This device**. If setup isn't finished, the line under **Remote access on this phone**
   says why.
3. Away from home, open the app as usual.

If the phone doesn't connect away from home, turn **Remote access on this phone** off and on, then reopen the app at
home.

Each phone is set up separately, and so is each account on it. Signing out of the app forgets that phone's setup. Sign
in again at home to set it up again.

In a web browser, Quark still works only on your home WiFi.

The Mac and Windows apps don't have remote access yet. **Settings → This device** says so, and at home they
work as usual.

### Pause it on one phone

In the iPhone and Android apps, **Settings → This device** has **Remote access on this phone**. It
pauses remote access for that phone alone. Pick **For 1 hour**, **Until I'm back on home Wi‑Fi**, or **Until I turn it
back on**. Everyone else keeps remote access.

### Turn it off (admins)

1. Open **Settings → Network and remote access**.
2. Turn off the **Your Quark** switch on the **Remote access** card.
3. Quark asks **Turn off remote access for everyone?** Tap **Turn off** to confirm, or **Cancel** to keep it on.

Every device away from home loses access. At home, everything keeps working. Phones you have already used stay set up,
so turning it back on later brings them straight back.

## Who can change it

Only an admin can turn remote access on or off, and only admins see **Network and remote access** in Settings. If you
are not an admin, ask an admin of your Quark. You can still pause it on your own phone.

Remote access does not skip signing in. Everyone still signs in with their own account, just as at home.

## If something goes wrong

**The card says Couldn't connect.** Remote access is still switched on, but your Quark could not connect. The card
says "Remote access is still switched on, but your Quark couldn't connect. It keeps trying, but you can't reach it away
from home yet." Then:

1. Make sure your home internet works. Try opening any website on your home WiFi.
2. An admin taps **Try again**. If the problem was short-lived, this fixes it.

Still stuck? Tap **Get help**, or see [Help](/docs/help). An admin can also tap **Turn off**.

**The app doesn't reach Quark away from home.** Ask an admin to check that remote access shows **On** in **Settings →
Network and remote access**. Check that **Remote access on this phone** isn't paused. If you haven't opened the app at
home since remote access was turned on, or since you last signed in, do that. If it still doesn't connect, turn **Remote
access on this phone** off and on, then reopen the app at home.

**The phone shows a message about remote access.** These are the ones you may see, and what each means:

- "Open Quark once on your home Wi-Fi to finish setting up remote access." This phone isn't set up yet, and it can
  only be set up at home.
- "Remote access is off on your Quark. An admin can turn it on in Settings."
- "Your Quark isn't connected to remote access yet. We'll keep trying." Your Quark is still connecting. Give it a
  minute.
- "Your Quark can't add this phone to remote access right now. An admin can turn remote access off and on again in
  Settings to fix it."
- "Remote access couldn't start on this phone" or "Your Quark stopped accepting this phone". Open the app at home
  again so the phone can be set up again.

**The app says You're not connected.** On a phone, the screen gives a reason, such as **Finish setting up at home.**,
**Remote access is paused.**, **Your Quark isn't answering.**, **No internet on this phone.** or **This Wi‑Fi needs a
sign-in first.** Follow the line under it. A short **Reconnecting…** is normal and clears by itself.

**The card shows an error with Retry.** The app could not read the card. Tap **Retry**. If it says **Not connected**,
the app cannot reach your Quark at all. See [Connecting](/docs/start/connecting#when-it-wont-connect).

## Related

- [How It Works](/docs/start/how-it-works): why Quark keeps your files at home
- [Connecting](/docs/start/connecting): finding your Quark on your home WiFi
- [Settings Reference](/docs/settings#network): everything else in **Network and remote access**
- [Security Guide](/docs/help/security-guide#remote-access): when to leave remote access off

## Nerd Notes

Checked against quark v0.70.0: the Settings card, the setup sheet, the turn-off dialog, the phone messages, the routes
and the pairing limit. The server talks to a networking service on the host over its local API. The phone apps still
use their own bridge.

**What leaves the box.** Only while remote access is on, and each time the Quark starts with it on:

- Each time an admin turns it on, the Quark asks AutoButler's provisioning service at `quark.ts.autobutler.org` for a
  single-use key (`defaultProvisioningURL` in `internal/settings/provision.go`). The request carries a device ID, the
  SHA-256 of the hostname and machine ID, not the names themselves (`DeviceID` in the same file). The first request
  creates a private network for your household alone. Later requests rejoin it. After a restart, a Quark that is
  already enrolled reconnects with the state saved on its host and does not fetch a new key.
- The Quark then asks the host's networking service to join that network through AutoButler's coordination server
  (`internal/settings/remote.go`) and stays connected so your phones can find it. The in-process reverse proxy is
  gone: `StartProxy` is a no-op.
- A paired phone does not upload diagnostic logs or client metrics. Both phone libraries compile that uploader out,
  and each turns it off before its node starts (`packages/tailnet_flutter/cmd/tsnetbridge/bridge.go`). The server
  does not embed that library. When a direct connection is not possible, traffic can pass through third-party relay
  servers. Those servers see IP addresses and cannot read the traffic.
- Quark's sign-in still guards the API. [Share links and published folders](/docs/users#sharing-without-an-account)
  are the exception, and they skip it at home too. Your files are not uploaded to AutoButler. The pairing answer names
  the Quark as `http://<private-network-address>:80`.

None of this happens while remote access is off.

**Phones.** A signed-in app on iOS or Android that reaches the Quark at home and has no saved pairing calls
`POST /api/v0/settings/remote-access/devices`. That returns a single-use key for the phone and the Quark's private
address. The app keeps them in platform secure storage and starts its own embedded node, with an on-device proxy in
front of the Quark (`lib/controllers/connection_controller.dart`, `lib/services/device_pairing_store.dart`). The app
probes the home address first and the remote address second. The remote address is never shown on screen. The web app
does nothing here: the page is already on whatever address the browser used. Pausing on one phone stops only that
phone's node and never calls the Quark. The desktop app has no node yet, so it shows a sentence in place of the
switch.

The app saves a pairing only after the phone's own connection starts. On each check at home it drops a pairing whose
connection isn't running, whose key the Quark rejected, or that was made before the Quark's remote address changed,
and pairs again in the same check. Signing out forgets the phone's node and pairing for that Quark, so the next person
to sign in doesn't inherit them.

`POST /api/v0/settings/remote-access/devices` answers `409` when remote access is off or the Quark has no household to
add to, `503` while the Quark is still connecting, and `429` when one account asks for too many keys: three at once,
then one every 30 minutes (`PairDeviceBurst` and `PairDeviceRate` in `internal/settings/remote.go`).

**API.** `GET /api/v0/settings/remote-access` returns `enabled`, `connected`, and `needsSetup`, plus `remoteUrl` once
connected. `POST` turns it on and `DELETE` turns it off; both are admin only
(`internal/settings`). Turning it off signs the networking service out and keeps its machine key, so turning it on
again rejoins as the same node. A failure reason goes to the Quark's log, never to the screen. The app shows
`Errors.remoteAccessFailing` instead.

`GET /api/v0/settings/remote-access/paths` is an admin-only debugging aid. For each device it says whether traffic goes
`direct` or through a `relay`, with byte counts and the last handshake, and it reports the Quark's last network check.
`?refresh=true` runs a new check first. Nothing in the app shows it. See `docs/remote-access-path.md` in the Quark
repository.

**Containers.** Keep the whole `/var/lib/quark` directory on a volume, not just `data/` inside it. The server talks
to the host's networking service. The published image does not include that service. This page does not describe a
container remote-access setup. If you set `QUARK_TRUSTED_PROXIES`, the sign-in rate limiter needs the real client
address. See [Self-Hosting](/docs/nerd-notes/self-hosting).

**Screens.** The card, the setup sheet and the turn-off dialog are `RemoteAccessPanel`, `RemoteAccessSetupView` and
`remote_access_turn_off_dialog.dart` in `packages/quark_widgets`. The user journeys are JN-ST-011 and JN-ST-012 in
`docs/user-journeys/settings.md`.
