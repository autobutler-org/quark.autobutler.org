---
title: Feeds
description: Follow the news sites and blogs you like, and read their new articles in one place on your Quark
navigation:
  title: Feeds
  order: 1
---

# Feeds

Feeds gathers new articles from the websites you follow into one list. News sites, blogs, a school's notices: you pick
them, and your Quark checks them for you.

It works with any site that offers a feed, sometimes called RSS or Atom. Many news sites and most blogs have one.

Your subscriptions, and what you have read and starred, belong to your own account and follow you to every device you
sign in on.

## How to use it

1. Open the app menu and tap **Feeds**.
2. Tap **Subscribe** at the top.
3. Type the website's address, such as `https://example.com`. Quark looks for the site's feed.
4. If you like, add a **Label** (your own name for it) and a **Folder**, such as "News".
5. Tap **Subscribe**. If the site has more than one feed, Quark lists them. Tap the one you want.
6. Tap an article to read it.

On a computer, your library, the articles and the open article sit side by side. On a phone, you move from one to the
next, and the back button takes you back.

## Reading

- **All Unread**, **All Articles** and **Starred** are at the top of the library. Your folders and feeds are below.
- **Unread**, **All** and **Starred** above the articles narrow the list. Newest articles come first.
- Unread articles are in bold with a dot. Opening one marks it read.
- Tap the star to keep an article. Starred articles aren't cleared out as they age.
- **Mark all read** is above the article list and in each feed's menu. A folder's menu has **Mark folder read**.
- **Open original** opens the article on its own website. Some sites put only a summary in their feed.

Quark checks most feeds about once an hour. To check right away, tap **Sync all feeds** at the top, or choose
**Sync now** in one feed's menu.

### Pictures

Your Quark fetches the pictures in an article for you, so the website sees your Quark and not your phone or computer.
To leave pictures out, choose **Block remote images** in the feed's menu. You can still tap **Load via Quark proxy**
on a single picture. This choice stays on the device you made it on.

### Without a connection

When your device can't reach your Quark, Feeds shows the recent articles it saved earlier, with the message "Offline —
showing cached articles". You can still mark articles read or star them. Those changes are sent when you reconnect.
Pictures may not load until then.

## Organizing your feeds

Open the menu beside a feed:

- **Rename / Move folder** changes its label or folder. Leave the folder blank to take it out of one.
- **Unsubscribe** removes the feed and its saved articles, starred ones included. Quark asks you first.

## Moving from another reader

Most feed readers can save your subscriptions to a file, called an OPML file. Quark reads it.

1. In your old reader, export your subscriptions. The file ends in `.opml` or `.xml`.
2. In Feeds, open the menu beside **Subscriptions** and choose **Import OPML…**.
3. Tap **Choose OPML file** and pick the file.
4. Check the preview. It shows what will be added, what you already have, and what won't work. Nothing is saved yet.
5. Tap **Import**, then **Done**.

Your folders come along. New feeds fill in a few at a time.

To take your subscriptions somewhere else, choose **Export OPML** in the same menu. You get a file named
`quark-feeds.opml`. Keep it private: some feed addresses contain a personal key.

## Notifications

Feeds are quiet until you ask. To hear about new articles from one feed:

1. Open the feed's menu and choose **Notifications: Off**.
2. Pick **All new articles** for a summary each time new articles arrive, or **Digest only** to gather them into one
   running notice.
3. Tap **Save**.

The notice appears under the bell at the top of Quark. It gives a count, such as "3 new articles in Tech Blog", and
never the headlines. The first batch from a new feed doesn't notify you.

To silence every feed at once, turn off **New feed articles** in **Settings → Apps and notifications → Notifications**.
**Quiet hours** in the same place holds notices back for part of the day.

## Feeds for the whole household

An admin can publish a feed to one or more [groups](/docs/users#groups). Everyone in the group gets it without
subscribing, including people who join later. Pick **everyone** to reach every account.

### Publish a feed

1. Tap **Subscribe** and type the address. For a feed you already follow, open its menu and choose **Publish to
   groups** instead.
2. Under **Publish to groups**, pick the groups.
3. Tap **Subscribe**, or **Save** for a feed you already follow.

Only admins see these choices. The label and folder you set are the ones everyone sees. Published feeds don't send
notifications.

To change it later, open the feed's menu:

- **Published to:** changes the groups. Pick none, and it goes back to being the publisher's own feed.
- **Remove feed** takes it away from everyone, along with its articles. Quark asks you first.

### If a feed was published to you

It has a **Published** badge. What you read and star in it is still your own.

Don't want it? Choose **Hide** in its menu. That hides it for you only. To bring it back, open **Hidden** at the
bottom of your library and tap **Show**.

## If something goes wrong

- **Quark can't find a feed at an address.** Not every site has one. Look for an "RSS" link on the site, and paste that
  address instead.
- **A feed on your home network is refused.** Quark only follows feeds on the public internet.
- **"Sync failing" above the articles.** The site has not answered properly several times in a row. Tap **Retry sync**.
  If it keeps failing, the site may have moved or dropped its feed.
- **"That feed is already published."** An admin tried to publish a feed twice. Open the published one's menu and add
  groups there.
- **An old article is gone.** Quark clears out articles after about 90 days, and sooner for a very busy feed. Star the
  ones you want to keep.

## Related

- [Users and sharing](/docs/users): accounts, admins and groups
- [Settings](/docs/settings): your own choices for the app
- [Books](/docs/books): longer reading, from the PDFs and EPUBs on your Quark

## Nerd Notes

Checked against the quark v0.72.0 source.

**Formats.** RSS, Atom, RDF and JSON Feed. Subscribing to a site page reads its `<link rel="alternate">` tags.

**Endpoints**, all under `/api/v0` with the usual bearer token:

| Method   | Path                                        | What it does                                                |
| -------- | ------------------------------------------- | ----------------------------------------------------------- |
| `GET`    | `/feeds`                                    | Your feeds, and the published feeds you see                 |
| `POST`   | `/feeds`                                    | Subscribe, or publish with `groupIds` (admin)               |
| `GET`    | `/feeds/{id}`                               | One feed                                                    |
| `PATCH`  | `/feeds/{id}`                               | Change `name`, `folder`, `notifyMode` or `groupIds` (admin) |
| `DELETE` | `/feeds/{id}`                               | Unsubscribe, or remove a published feed (admin)             |
| `PUT`    | `/feeds/{id}/hidden`                        | Hide a published feed for yourself. `DELETE` shows it again |
| `POST`   | `/feeds/sync`, `/feeds/{id}/sync`           | Check all your feeds, or one, now                           |
| `GET`    | `/feeds/entries`                            | Articles, newest first, 50 at a time and at most 200        |
| `GET`    | `/feeds/entries/{id}`                       | One article                                                 |
| `PATCH`  | `/feeds/entries/{id}/state`                 | Set `read` or `starred`                                     |
| `POST`   | `/feeds/entries/state/reconcile`            | Send changes made offline                                   |
| `POST`   | `/feeds/mark-read`                          | Mark everything read, by feed, folder or date               |
| `GET`    | `/feeds/entries/{id}/images/{key}`          | A picture from an article                                   |
| `GET`    | `/feeds/opml`                               | Export as OPML 2.0                                          |
| `POST`   | `/feeds/opml/preview`, `/feeds/opml/import` | Check an OPML 1.0 or 2.0 file, or import it                 |
| `POST`   | `/feeds/notifications/dismiss`              | Clear feed notices, optionally for one `feedId`             |

With `discover: true`, `POST /feeds` takes a site page and looks for its feed. Several feeds on one page answer `409`
with the `candidates`.

**Checking feeds.** The Quark looks for due feeds every 5 minutes. Each feed is due about an hour after its last check,
or later if the site's `Cache-Control: max-age` asks for it, up to a day. Requests are conditional (`ETag` and
`Last-Modified`), and at most four run at once. After an error the wait starts at 15 minutes and grows to at most a
day. Five errors in a row mark the feed as failing.

**Kept articles.** Each feed keeps up to 500 unstarred articles from the last 90 days. A starred article is kept past
both limits until its feed is removed.

**Limits.** A feed document can be 5 MiB, a picture 10 MiB, and an OPML file 2 MiB with 2,000 subscriptions.

**Privacy.** Article HTML is cleaned on the Quark before it is stored, and the app draws it without a web view. Pictures
load through the Quark, by key and never by address, and only as raster images. SVG is refused. Addresses that resolve
to a private, loopback or link-local range are refused, redirects included. Sites see the user agent `Quark`.

**Published feeds.** A non-admin never receives a published feed's address or groups, because an address can hold a
private token. OPML export leaves published feeds out, for admins too. If a feed's only group is deleted, the feed
returns to its publisher.

**On the device.** The offline copy holds up to 200 articles and 4 MiB, per Quark and account. When offline changes
meet newer ones, read wins over unread and starred wins over unstarred.

**Notices.** `notifyMode` is `off`, `all` or `digest`. If a site suddenly reissues all its old articles as new, the
Quark skips the notice for that check and says so in the library.

**Live updates.** `feed_changed`, `feed_synced` and `feed_state_changed` carry ids and counts, never an address or a
headline. See the [event list](/docs/nerd-notes#nerd-notes).
