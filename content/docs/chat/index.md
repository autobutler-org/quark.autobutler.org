---
title: Chat
description: Message the people on your Quark in shared channels or one to one, with messages locked on your own device
navigation:
  title: Chat
  order: 1
---

# Chat

Chat lets the people on your Quark message each other. Talk in a shared channel, such as one for the whole family, or
message one person on their own. You can send files, photos and stickers, run a quick poll, and branch off a side
conversation.

Each message is locked on your phone or computer before it is sent. Your Quark stores the locked copy. It cannot read
what you wrote. Only the people in the channel can. Files you attach are locked the same way.

Chat is part of every Quark. There is nothing to turn on.

**Updating from before v0.72.0?** That update changed how chat keys are locked, and it cleared the messages, polls and
files already in Chat. Your channels, direct messages and members stay. See
[Your older messages are gone](/docs/chat#your-older-messages-are-gone).

## How to use it

![The Unlock your messages screen, which asks for your account password before Chat opens in a browser.](/assets/docs/chat.webp)

### Send your first message

1. Open **Chat** from the app drawer. On a wide window it opens on `general`, the channel everyone is in. On a phone
   it opens on the channel list. Tap a channel to open it full screen, and use the back button to return to the list.
2. Type in the box at the bottom.
3. Press Enter on a keyboard, or tap the send button.

Your message shows up straight away. Messages from others arrive while you watch, with no need to refresh.

### Start a new channel

1. In Chat, tap **New channel** in the top bar. On a phone, tap **+** over the channel list first.
2. Give it a name and, if you like, a topic.
3. Choose who can see it. **Private** means only the people you add. That is the default. **Everyone** means every
   account on this Quark can read and post in it.
4. Leave **Anonymous** off for an ordinary channel. Turn it on only if members should see each other by an alias. It
   can't be changed later. Read [Anonymous channels](/docs/chat#anonymous-channels) first.
5. Tap **Create**.

Two channels can't share a name, even with different capital letters.

### Message one person

1. In Chat, tap **Message someone** in the top bar. On a phone, tap **+** over the channel list first.
2. Pick one person, or a few. You can pick up to 15 other people.
3. Tap **Message**.

Quark opens a direct message with just those people. It is listed under **Direct messages**, named for the other
people in it, with a person icon where a channel has a `#`. The same people always get the same conversation, so the
next time you message them Quark opens it again.

There are two shortcuts. Tap **Message** on a person in a channel's member list. An admin can also choose **Message**
in a person's menu in **Settings → People**.

A direct message is not a channel:

- It has no name, and nobody can leave it or delete it.
- The people in it never change. Its settings are **Add people**,
  [**Auto-delete messages**](/docs/chat#auto-delete-messages) and, on a phone,
  [**Mute alerts**](/docs/chat#alerts-on-your-phone). **Add people** starts a new conversation with everyone
  plus the newcomer. The new conversation begins with a line such as "ada started this conversation by adding people
  to an earlier one. Messages from before stay there." The newcomer never reads the earlier messages.
- An admin who is not in it does not see it in Chat and can't open it.

If you are the only account on the Quark, **Message someone** says "No one else has an account on this Quark yet."

### Add people to a channel

1. Open the channel, then tap the gear beside its name.
2. Tap **Members**.
3. Search for a person or a group, pick a role, and tap **Add**.

Adding a group, such as `Family`, gives everyone in it the channel.

### Send a file or a photo

1. In a channel or a direct message, tap **Attach** beside the message box. On a phone it asks **File** or **Photo
   or video**, so you can pick straight from your photo library.
2. Choose the file. Type a caption in the box if you want one.
3. Send it.

A picture or video shows whole and without a frame in the conversation (up to 400 × 480 dp), with no bordered card or
buttons under it (since v0.76.0). A video has a play button. Other files, photos over 20 MB, and photos the device
can't decode show as a card with their name and size. See [Attachments](/docs/chat#attachments) for opening and saving
them.

![A photo sent in a channel, displayed directly in the conversation without a card
frame.](/assets/docs/chat-photo-attachment.webp){width="1600" height="1013"}

### Add an emoji or a sticker

1. Tap **Emoji** beside the message box.
2. On the **Emoji** tab, search or scroll, and pick one. It goes in where you were typing.
3. For a sticker, tap the **Stickers** tab and pick a picture. It is sent straight away, as its own message. Anything you
   had typed stays in the box.

You can also type a colon and a name. `:tada:` turns into 🎉. After a colon and two letters, a list of matches appears.
A message of one, two or three emoji and nothing else shows them large.

**Your own emoji.** Your household can add pictures of its own, such as the dog. It needs Quark v0.74.0 or later.

1. Tap **Emoji**, then **Add emoji** under **Custom**.
2. Tap **Choose a picture**. It can be up to 10 MB. Quark shrinks it and drops its location, and an animated picture
   becomes a still.
3. Give it a name, such as `our-dog`, and tap **Add**.

Everyone who uses Chat on your Quark then has it under **Custom**, and `:our-dog:` types it. You can react with it too.
An admin can take one out with **Remove**. Messages that used it then show `:our-dog:` as text. A Quark holds up to 200.

The stickers come with the app, grouped as **Greetings**, **Reactions**, **Family**, **Food** and **Pets**. Showing one
fetches nothing from the internet. You can't add stickers of your own.

### Ask a question with a poll

1. Tap **New poll** beside the message box.
2. Type the question and pick the kind of answer. Tap **Add question** to ask more than one thing.
3. Tap **Post poll**.

People answer on the card that appears in the conversation. [Polls](/docs/chat#polls) has the details.

## Getting around

On a wide window, the channels, the messages and the members sit side by side. On a phone, Chat opens on the channel
list. Tapping a channel opens it full screen, with a back button. The members open as a sheet.

A small dot on a person's picture means they are online: Quark is open on one of their devices. Online does not mean
they are reading Chat. There is no "last seen", and nothing about who was online is kept. An anonymous channel shows
no dots. You only see someone online when you share a channel or a direct message with them.

When you paste a web address in the phone or desktop app, Quark may show a preview card with the page's title. Your
device fetches that page once, before you send. You can remove the card before sending. People who read the message
do not contact that website to draw the card, and neither does your Quark. The web app sends the link as plain text
and still shows a card someone else sent. Only the first address in a message gets a card.

![The general channel on a wide window. The channel list is on the
left, the conversation is in the middle, and the member list is on
the right. One message has a "3 replies" line under it.](/assets/docs/chat-general.webp){width="1600" height="1013"}

On a wide window you can drag the edge of the channel list or the member list to make it wider or narrower. **Hide
channels** and **Hide members**, beside the channel's name, fold a list away. **Show channels** and **Show members**
bring it back. Quark remembers this on that device.

The channel list has your channels first, then **Direct messages**. Under each name is the start of its newest message,
with the time it was sent. Your device unlocks that line itself. While chat is locked, you see only the time.
An admin also has **Other channels**: private channels they are not in.

When there is something new, the **Chat** row in the drawer shows a dot. In the channel list, a channel with unread
messages is in bold, with a count beside it. If one of those messages mentions you, an "@" and a number show beside
the count. Reading the channel on one device clears it on your others too.

## Reading and replying

Each message has a menu.

- **On a computer**, right-click the message, or use the three-dot **Message actions** button at its end. You can also
  drag across messages to select the text.
- **On a phone or tablet**, press and hold the message. It lifts off the page with a row of six common emoji and
  **More emoji** above it, and the actions below it. There is no three-dot button.

The menu has **Copy text**, **Reply**, **Forward**, **Save**, **Start side conversation**, **Add reaction**, **Edit** on
your own messages and, if you are allowed, **Delete**. A Viewer gets no **Reply** and no **Add reaction**. A sticker has
no **Copy text**, **Forward** or **Edit**.

**Reply.** **Reply** quotes the message above yours. A strip over the box says "Replying to" and the person's name.
Tap the quote in the sent message to jump to the original. If the original was deleted, the quote reads "Original
message unavailable". A reply stays in the channel. For a separate thread, use a
[side conversation](/docs/chat#side-conversations).

If a message keeps getting quoted, Quark may suggest a side conversation. After about three replies that trace back to
the same message, a card over the box asks "Move these replies to a side conversation?" Tap **Start side
conversation**, or **Not now**. Your device notices this by itself. Your Quark can't see who is quoting what.

**Forward.** **Forward** sends a copy of a message, with its files, to another channel or direct message. Pick where it
goes from the list. The copy is from you and is marked "Forwarded". It does not say who wrote the original or where it
came from, so mention that yourself if it matters. Changing or deleting the original does not change the copy. A poll
or a sticker can't be forwarded.

**Save.** **Save** puts a message on your own list, so you can find it again. See
[Saved messages](/docs/chat#saved-messages).

**Edit.** **Edit** puts your message back in the box under a strip that says "Editing message". Change it and send.
The message then shows "(edited)". Its reactions and attached files stay. Quark keeps no earlier version, on the Quark
or in the app. Only the person who wrote a message can edit it. A poll can't be edited.

**Delete.** Anyone can delete their own messages. A deleted message reads "This message was deleted".

**Reactions.** Tap the reaction button on a message and pick an emoji. **More emoji** opens the full set, with a
search box. Tap a reaction under a message to add yours. Tap it again to take it back.

**Mentions.** Type `@` and the first letters of a name, then pick the person from the list. Their name is highlighted
in the message, and the whole message is highlighted for them. A mention sends no alert of its own. On a phone, any new
message can show one. See [Alerts on your phone](/docs/chat#alerts-on-your-phone).

**@everyone.** `@everyone` mentions every member of the channel at once. It only works from someone with the
**Mention everyone** permission, which Moderators and Owners have. From anyone else, it shows as plain text. It sends
no alert of its own either.

**Typing.** While someone is writing, a line above the box says so: "carol is typing", "carol and dave are typing",
or "Several people are typing". It goes away after a few seconds, or when the message arrives. It shows who is
typing, never what.

**Search.** Tap the magnifier in the channel's header, **Search messages**. Search runs on your device, one channel at a
time. Your Quark never sees what you search for. How far back it looks depends on where you are:

- **In the phone and desktop apps**, it searches the messages saved on that device: the ones you have opened there,
  even if they are not on screen now. Tap **Save older messages** to add the rest of the channel. Tap a match to go to
  it. [What your device keeps](/docs/chat#what-your-device-keeps) says how they are stored.
- **In a browser**, it searches only the messages loaded on the page. Tap **Load older messages** to look further back.
  Nothing is saved, so a reload starts again.

The line under the search box says which it is, such as "2 matches in the messages saved on this device."

A few limits:

- A very long message won't send. Chat says "That message is too long. Split it into shorter ones."
- If you send a lot of messages very fast, chat asks you to wait: "Too many requests. Wait a moment and try again."
  That is separate from a channel's [slow mode](/docs/chat#slow-mode).

If a message can't be sent, a row above the box says so, with **Retry** and **Discard**.

### When you can't reach your Quark

You can keep writing when your Quark is out of reach, such as on a plane or during a power cut at home. It needs Quark
v0.74.0 or later.

1. Send your message as usual. It waits above the box, marked **Waiting to send**.
2. To change your mind, tap **Edit** or **Cancel** beside it.
3. When your device reaches your Quark again, your messages go out in the order you wrote them, and each shows **Sent**.

- Photos and files wait too. In a browser, they have to be small: up to 2 MB.
- In the phone and desktop apps, waiting messages are still there after you close the app and open it again. In a browser,
  they last only as long as the tab stays open.
- A message that has waited more than 7 days is not sent on its own. Tap **Retry** if you still want to send it.
- Signing out deletes messages that are still waiting.

**Reading.** The phone and desktop apps also show the messages you had before the connection went: up to the newest 500
in each channel you have opened on that device. Attached files and side conversations are not kept. Editing, deleting
and reacting wait until you are connected again. A browser shows only what the page had already loaded.

### Formatting

You can format a message by typing a few marks around the words. This is called Markdown.

| Type this                         | To get                                      |
| --------------------------------- | ------------------------------------------- |
| `**bold**`                        | Bold                                        |
| `*italic*` or `_italic_`          | Italic                                      |
| `~~gone~~`                        | Crossed out                                 |
| `> words`                         | A quote                                     |
| `- item` or `1. item`             | A list                                      |
| `[label](https://example.com)`    | A link with a label                         |
| `` `code` ``                      | Text shown exactly as typed                 |
| A line of ` ``` ` above and below | A box of exact text, with a **Copy** button |

On a computer, select some words and press Ctrl+B for bold or Ctrl+I for italic. On a Mac, use Cmd.

Headings, tables and pictures written in Markdown stay as you typed them. To send a picture, attach it. **Copy text** and
**Edit** give you the message as it was typed, marks included. To show a mark as it is, put a backslash before it, as in
`\*this\*`.

### Saved messages

Saving keeps a private list of messages you want to find again, such as an address or a recipe.

1. Open the menu on a message and choose **Save**.
2. To see your list, tap **Saved messages** in the top bar.
3. Tap a message in the list to go to it in its conversation.

To take one off, open its menu and choose **Remove from saved**.

- Only you see your list. Other members don't, and neither does an admin.
- The list follows your account to every device you sign in on.
- It points at the message. It does not keep a copy. If the message is deleted, by hand or by auto-delete, it leaves your
  list too.
- If you leave a channel or are removed, what you saved there comes off your list. Joining again does not bring it back.

### Alerts on your phone

The iPhone and Android apps can show an alert when a message arrives in a channel you are not looking at. The web and
desktop apps show no chat alerts.

Since v0.75.0, alerts work beyond an open app:

- **Background sync** checks for new messages periodically on iPhone and Android.
- **Instant chat alerts (Android):** an opt-in foreground service keeps alerts arriving even when the app is closed.
- **Wake-ping relay:** Quark sends an empty wake ping through `https://push.autobutler.org` (admins can turn it off with
  `QUARK_PUSH_RELAY_URL=off`) so the phone wakes up and fetches from your Quark. No message text or sender goes through
  the relay. (iOS APNs delivery is wired in the codebase, pending Apple Developer Portal provisioning in the built app.)

1. Open **Chat** on your phone. The first time, it asks "Get chat alerts on this phone?"
2. Tap **Allow alerts**, then allow them when the phone asks. **Not now** leaves them off.

To turn them on later, open **Settings → Notifications → Chat alerts** and tap **Allow alerts on this phone**.

The alert says "New message" with the channel's name, or the names of the other people in a direct message. It never
shows what the message says. Anyone who can see your screen can read those names. Tap the alert to open the channel.

You get no alert for your own messages, for ones you already read on another device, or for replies in a side
conversation you are not part of.

- **To quiet one channel or direct message**, tap the gear beside its name on your phone and choose **Mute alerts** (or
  **Mentions only** to alert only when someone mentions you or `@everyone`, since v0.75.0). **Unmute alerts** brings
  them back.
- **To quiet them all**, turn on **Do Not Disturb** under **Settings → Notifications → Chat alerts**.

Both follow your account to every phone you use. Unread counts carry on as usual.

### Nicknames and labels

Pick a **nickname** and people see it in place of your username. It needs Quark v0.74.0 or later.

1. Open **Settings → Account** (under **Profile**) and tap **Chat nickname**.
2. Type a name of up to 32 characters and tap **Save**. To go back to your username, empty the box and save.

- It shows on your messages, old ones included, and in direct messages. The member list shows your username under it.
- People can mention you by it.
- It can't be someone else's username or nickname.
- It never shows in an [anonymous channel](/docs/chat#anonymous-channels).
- [Checking a safety number](/docs/chat#check-that-you-are-talking-to-the-right-person) always shows the username, so
  a nickname can't be used to pass for someone else there.

A **label** is a few words after your name in one channel or direct message, such as "Treasurer". Open the member list,
open the menu on your own row, and choose **Add a label**. It gives you no extra permissions. An anonymous channel has
none.

An admin can clear a nickname or a label, but can't write one for you. Your Quark stores both unlocked, like your
username.

### Attachments

Anyone who can attach files in a channel has the **Attach** button. Members, Moderators and Owners can. A Viewer
can't.

- **Open it.** Tap a picture to see it larger. Tap the play button on a video to watch it.
- **Save to device** puts a picture or video in your phone's photo library. For a photo or video (since v0.76.0), open
  the message's menu, press and hold the picture, or open it full screen (on a phone, tap **More options**). For any
  other file, tap **Save to device** on its card; in a browser it saves as a normal download.
- **Save to my files** lives beside **Save to device** in the same menu, hold sheet, or card. It opens a folder picker
  on your own files. Choose a folder and tap **Save here**. If a file with that name is already there, both are kept.

### Pinned, scheduled, and reminder messages

Added in v0.75.0:

- **Pinned messages:** pin important messages in a channel (up to 25 per channel). Open the **Pinned messages** sheet
  from the channel header to browse them and jump straight back to the original message.
- **Scheduled messages:** schedule a message on your device to send later.
- **Message reminders:** set a private, on-device reminder on any message so you can come back to it later.

### Channel areas, resources, noticeboards, and admin overview

Added in v0.75.0:

- **Channel areas:** group channels by household area (such as Home, Projects, or Family) and collapse areas you don't
  need open.
- **Channel resources:** attach shared files, links, or notes to a channel's **Resources** sheet. Access is checked when
  each person opens a resource.
- **Noticeboards and system notices:** choose **Noticeboard** when creating a channel for announcement-style updates,
  and manage labeled local system notices in household notice settings.
- **Chat admin overview:** admins have an overview sheet showing channel health, activity, and member remedies without
  reading private messages.

Things to know:

- A file is locked on your device before it is sent, like a message. Your Quark stores it without being able to open
  it, and does not learn its name or what kind of file it is.
- **Save to my files** makes an ordinary file. That copy is not locked. It is as readable as anything else in
  [Files](/docs/files), and an admin can open it.
- A picture larger than 20 MB can be sent and saved, but the viewer won't open it.
- A side conversation's reply box takes text only. Attach files in the channel itself.

### Side conversations

A side conversation is a set of replies under one message. It keeps a long back-and-forth out of the channel.

1. Open the menu on a message and choose **Start side conversation**.
2. A panel opens beside the channel, with that message at the top. On a phone it opens as a sheet.
3. Type in the box marked **Reply** and send.

The reply shows in the panel, not in the channel. A side conversation only exists once it has a reply, so opening the
panel and closing it again changes nothing.

![A side conversation open beside the channel. The original message
is at the top of the panel, three replies sit below it, and a Reply
box with an Also send to channel tick box is at the bottom.](/assets/docs/chat-thread.webp){width="1600" height="1013"}

- **Finding one.** A message with replies has a line under it, such as "2 replies, last 5m ago". Tap it. A dot before
  the line means there are replies you have not read. **Side conversations**, in the channel's header, lists them all.
  One with no reply in the last week is folded under **Quiet**.
- **Also send to channel.** Tick this under the panel's box to post your reply in the channel as well, as an ordinary
  message quoting the original. They are two separate messages. Editing or deleting one leaves the other alone.
- **Unread counts.** New replies count toward the channel's unread number if you wrote the original message, replied
  there, or were mentioned. Reading the channel does not mark a side conversation read, and the other way round.
- **One level deep.** A reply in a side conversation can't start another one.
- **What needs the channel.** Search, files and polls stay in the channel.
- **If the original is deleted,** the replies stay. The panel then reads "Original message unavailable" at its top.

You need to be able to send in the channel to start one or reply in one. A Viewer can still read them.

## Polls

A poll is a message with a question on it. Anyone who can send messages in a channel can post one.

![A poll in a channel asking where to have dinner. Each choice has a bar showing how many people picked
it, with Answer, Close poll and Export buttons under it.](/assets/docs/chat-poll.webp){width="1600" height="1013"}

Each question is one of six kinds: **One choice**, **Several choices**, **Written answer**, **Number**, **Date** or
**Rating**. **Add question** puts another question on the same poll. One person gives one answer, covering every
question.

The poll has four settings:

- **Close at a set time.** The poll stops taking answers then. The time can be up to a year away.
- **Allow changing an answer.** With this off, your answer is final once you tap **Answer**.
- **Anonymous.** No member sees who gave which answer. That includes the person who posted the poll. You still see
  your own.
- **Show results after it closes.** Until the poll closes, everyone sees only their own answer and the line "Results
  appear when the poll closes." The person who posted it sees the tally all along.

To answer, pick or type your answer on the card and tap **Answer**. If changing is allowed, the button becomes
**Change answer**, and a new answer replaces the old one. Answering uses the same permission as reacting, so a Viewer
sees the poll but can't answer it.

The person who posted the poll can tap **Close poll** at any time. A poll can't be edited after it is posted.

**Export** saves the results as **CSV**, **JSON** or a **Sheet**. **Download** saves the file to your device.
**Save to Quark** puts it in your home folder. The dialog warns that a copy saved to your Quark is not end-to-end
encrypted: it is a plain file, like any other in Files. The export of an anonymous poll names nobody.

### How private a poll is

The question, the options and every answer are locked on your device, like a message. All answers are padded to the
same size, so their length gives nothing away.

Your Quark can still see:

- that a message is a poll, its four settings, its closing time, and when it was closed
- who answered which poll, and when, and when an answer was changed

**Anonymous** hides names from the other members. It does not hide them from the Quark itself. The poll form says so:
"Someone with access to the Quark device itself could still find out." In detail:

- While it takes your answer, the running Quark knows it is you. It has to, so it can refuse a second answer and show
  you your own.
- It does not store your account beside an anonymous answer. It stores a tag instead. A copy of the Quark's data, such
  as a backup, does not tie an anonymous answer to a person.
- Someone who has the Quark device itself, or its disk, can match each anonymous answer to an account. If that person
  is also in the channel, they can read the answers too.
- In the app, nobody is shown who gave which answer. That includes the person who posted the poll, and an admin.
- A backup made before Quark began storing the tag can still name who answered.

## Roles in a channel

Each person in a channel has a role. It decides what they can do there:

- **Viewer** can read.
- **Member** can also send messages, react, answer polls, and attach files.
- **Moderator** can also delete other people's messages, remove other people's reactions, manage members, and use
  `@everyone`.
- **Owner** can also rename and delete the channel, and change its settings.
- **Custom** lets you tick each permission on its own.

You can't hand out a permission you don't have yourself. Anyone can delete their own messages.

Everyone in a direct message has the Member role. That can't be changed.

### Channel settings

Tap the gear beside the channel's name. What you see depends on your role:

- **Edit name and topic**. The same window has **Slow mode** and **New members see earlier messages**.
- **Auto-delete messages**: have old messages deleted on their own
- **Members**: add people or groups, change their role, or remove them
- **Mute alerts**, on a phone: stop [alerts](/docs/chat#alerts-on-your-phone) from this channel, for you only
- **Leave channel**
- **Delete channel for everyone**: type the channel's name to confirm. Its messages are gone for everyone.

`general` can't be left or deleted. A direct message has only **Add people**, **Auto-delete messages** and, on a phone,
**Mute alerts**.

### Slow mode

Slow mode limits how often each person may post in a busy channel. An Owner, or an admin, sets it.

1. Tap the gear beside the channel's name, then **Edit name and topic**.
2. Under **Slow mode**, choose how often each member may post, from **One message every 5 seconds** to **One message
   every 6 hours**. **Off** is the default.
3. Tap **Save**.

After you post, the box reads "Slow mode is on. You can send again in 1m 00s." and counts down. What you type stays in
the box until you can send it.

- Messages, polls, files and side conversation replies all count as a post. A channel and its side conversations
  share one limit.
- Reactions, poll answers and edits never wait.
- Admins, people who manage the channel, and people who can delete messages are exempt. That means Moderators and
  Owners.
- A direct message has no slow mode.

### Auto-delete messages

A channel can delete its messages once they reach a certain age. An Owner, or an admin, sets it. In a direct message,
anyone in it can. Every channel starts with this off.

1. Tap the gear beside the channel's name, then **Auto-delete messages**.
2. Choose **After 7 days**, **After 30 days**, **After 90 days**, or **Custom** for any number of days from 1 to 3650.
3. Tap **Save**.
4. If this will delete messages sooner than before, Quark asks first. Read the warning, then tap **Yes, delete older
   messages**.

**This includes messages already in the channel, for everyone, and it can't be undone.** Photos, files, polls and
reactions go with them.

- Everyone sees a line under the channel's name, such as "Messages here are deleted after 30 days". The conversation also
  records who changed it.
- Your Quark does the deleting, about once an hour, even when nobody has the app open.
- Age counts from when a message was sent. Editing it does not keep it longer.
- It can't reach copies kept elsewhere. A backup made earlier still has the messages, and so does anything someone saved,
  forwarded to another channel, or took a screenshot of.
- Copies a phone or desktop app kept for search go too, once that app next connects to your Quark and loads its channels.
- To stop, choose **Off: keep messages**. That does not bring anything back.

### New members and earlier messages

Normally, someone you add to a channel can read everything that was said before they joined. An Owner, or an admin,
can change that.

1. Tap the gear beside the channel's name, then **Edit name and topic**.
2. Turn off **New members see earlier messages**.
3. Tap **Save**.

From then on, people you add see only what is sent after they join. Anyone already in the channel keeps what they can
read. This also applies to someone who joins through a group.

This is done with the channel's keys, not by hiding messages in the app. When someone joins, the channel gets a new
key, and the newcomer is never given the older ones.

- Someone who leaves and is added again starts over from when they come back.
- Turning the switch back on lets those people read the earlier messages, once a member who has the older keys is
  online to share them.
- It limits who is given a key. It does not stop a member who can already read the earlier messages from copying them
  to someone else.
- A direct message has no such setting, because nobody ever joins one.

## Anonymous channels

In an anonymous channel, members see each other by an alias, such as "Anonymous 4821", and not by their account name.
You choose this with the **Anonymous** switch when you create the channel. It can't be turned on or off afterwards. A
direct message is never anonymous.

**Anonymous means hidden from the other members. It does not mean hidden from admins, from the people who manage the
channel's members, or from the Quark.**

What an ordinary member sees:

- Everyone is listed by alias. There are no profile pictures, only initials, and no **Message** button.
- Messages, reactions, mentions and lines such as "joined" use the alias.
- A pencil on your own row lets you change your own alias.

What an admin sees, and what anyone with the **Manage members** permission sees:

- Each row shows the alias with the real account name beside it.
- They can change anyone's alias.
- That covers every admin of the Quark, in any anonymous channel, whether they are in it or not. In the channel, it
  covers Moderators and Owners, since both roles include **Manage members**. Giving someone that permission shows
  them who every member is.

An alias is 1 to 32 characters. Two people in a channel can't share one, even with different capital letters, and an
alias can't be someone's username. If the name is taken, Quark says "Someone in this channel already goes by that
name. Pick another one."

What an anonymous channel does not hide:

- **Your Quark knows who is behind every alias.** It sees who posts, reacts and answers, as in any channel. So does
  anyone with the Quark's data or a backup of it.
- **What you write is still locked,** the same as in any other channel. Anonymity is about your name, not your words.
- **Roles are visible.** Everyone sees what each alias is allowed to do. A role that only one person or one group
  has can point to them.
- **The name you pick.** You may choose an alias that hints at who you are, or your real name.
- **How you write.** Your wording, when you are online, and what you know can give you away.
- **Your own devices.** Someone who can use your signed-in app, or who knows your password, can tell which alias is
  yours.

You may wait a little longer for an anonymous channel to open after you are added. Your own app has to be opened
after you were added, before a member can share the key with you.

## Check that you are talking to the right person

Your Quark hands out the keys that lock messages to each person. If someone tampered with the Quark, it could hand out a
false one. You can rule that out by comparing a **safety number** with the other person.

1. In a channel or direct message you share, open the member list.
2. Tap the shield beside their name, **Verify identity key**.
3. Ask them to do the same for you. You should both see the same 60 digits.
4. Compare the digits in person or on a phone call. Don't compare them in Chat.
5. If they match, tap **Mark verified**. If they don't match, don't tap it, and tell whoever looks after your Quark.

- **You don't have to do this to use Chat.** Your device remembers each person's key the first time it sees it, and warns
  you if it changes later. Comparing numbers also covers that first time.
- **It counts for one device.** Verifying someone on your phone does not verify them on your laptop.
- **Remove verification** in the same window undoes it.
- An anonymous channel has no shield, because it would give away who is behind an alias.

**"bob's identity key changed."** Your device was given a different key for that person than the one it remembers. It
stops sharing this channel's keys with them, and stops accepting keys from them, until you check. There can be an
ordinary reason, but don't assume it. Tap **Review key**, compare the new number with them, and tap **Re-verify identity**
only if it matches.

## What you might see

### Your older messages are gone

Quark v0.72.0 changed how chat keys are locked, so that a copy of your Quark's data taken today can't be opened years
from now by a quantum computer. Messages locked the old way could not be carried over. The first time your Quark starts
on v0.72.0 or later, it clears every earlier message, poll, reaction and file in Chat. Channels, direct messages and
the people in them stay.

There is no way to bring those messages back in the app, and a chat backup from before the update does not hold keys the
new version can open. A file you had already saved out of Chat is not affected.

Everyone needs to update their app too. Until someone does, checking their identity key says "Ask bob to update the Quark
app. Until then you can't verify them or share encrypted chats with them."

### Messages and notices

**"Unlock your messages."** This appears on the web only, after you reload the browser tab. Type your account
password, the one you sign in with. There is no separate chat password. A wrong password changes nothing, and chat
stays locked until you enter the right one. The phone apps remember your keys between restarts, so they don't ask.

**"Waiting for the key to this channel."** You were just added to a private channel, and nobody in it has been online
since. Older messages say "Waiting for the key to read this message". Nothing is wrong. The key arrives the next time
someone in the channel opens Quark, and the channel opens by itself. Your Quark can't hand you the key. Only a member
of the channel can.

If the person who has the key may not be back for a while, an admin who can read the channel can tap the key button on
that notice, **Regenerate channel keys**. It makes a new key and shares it with every member who has set up chat, so
the channel can be used again. Messages sent before stay unreadable until the person who had the old key opens
Quark.

**"This channel's key isn't verified."** Messages still send and arrive. Quark couldn't confirm who made the newest
key. If no one in the channel expected a change, tell an admin.

**"Some earlier messages are hidden."** They were sent with a key you were never given, such as before you joined.
New messages are not affected, and there is nothing you need to do.

**"You are not a member of this conversation."** You can see the channel, but not read it. An admin sees this in a
private channel they are not in. Those are listed under **Other channels**.

**"You can read this channel but not send messages in it."** You are a Viewer.

**"Slow mode is on. You can send again in …"** The channel limits how often each person posts. See
[Slow mode](/docs/chat#slow-mode).

**Lines about the channel itself**, such as "ada gave bob Moderator" or "ada made a new key for this channel". These
record changes. A line Quark can't confirm came from the person it names is marked **Unverified**.

**What does this mean?** This link on a notice opens a short explanation called "How chat encryption works".

## What stays private

These are locked on your device, so your Quark stores only scrambled data:

- what each message says, including an edited message, a reply, and replies in a side conversation
- which message a **Reply** quotes
- which emoji each reaction is
- who you mention in a message
- an attached file: what is in it, its name, what kind of file it is, and its preview
- a poll's question, its options, and every answer
- formatting, emoji, which sticker you sent, and that a message was forwarded

What you search for never leaves your device at all.

These are not locked. Your Quark, and anyone who controls it, can see them:

- who is in which channel
- who is in a direct message with whom, when it was opened, and whether it was started by adding people to an earlier
  one
- in an anonymous channel, which account is behind each alias
- who sent a message, in which channel, when, and roughly how long it was
- that a message was edited, when it was last edited, and how long it is now. Not what changed, and not how many
  times.
- which messages have a side conversation, how many replies each has, and who posted them and when
- for an attached file, how big it is, who uploaded it, and which channel and message it belongs to
- who reacted to which message, and when
- that a message is a poll, its settings, and who answered it and when. See
  [How private a poll is](/docs/chat#how-private-a-poll-is).
- that someone is typing in a channel, and when. Quark keeps no record of it.
- how far each person has read in each channel and each side conversation
- which messages you saved, and when
- which channels you muted alerts for, and whether **Do Not Disturb** is on
- a channel's auto-delete setting
- your nickname and your labels
- the pictures and names of your household's own emoji. Not which messages use them.
- channel names and topics, and a channel's slow mode and earlier-messages settings. Admins can see the names and
  topics of private channels they are not in.

When someone leaves a channel or is removed, the channel gets a new key. They can't read anything sent after that.
Nothing can take back what they already downloaded or copied. The messages their app saved for search stay until it next
loads its channels.

Being an admin doesn't open old messages. An admin who adds themselves to a channel gets no key to what was said
before, and the members see them join. **Regenerate channel keys** makes a new key. It does not open messages sent
under an earlier one.

Direct messages get no admin view at all. An admin who is not in a direct message does not see it listed, can't open
it, and can't change it.

### What your device keeps

So that search can look back, the phone and desktop apps save the text of the channel messages and direct messages you
open. Before v0.73.0, the apps saved no message text on your device. For each message, the app keeps the text, who wrote
it and when. Attached files are not part of it.

- **It is one locked file on that device.** It opens only while Chat is unlocked in the app. The file is no use on its
  own.
- **It stays there.** It is not sent to your Quark or to your other devices, and iCloud and Android backups leave it
  out.
- **Signing out deletes it.** So does removing the Quark from the app.
- **Deleted and edited messages are dropped** as the app hears about them. A device that is offline doesn't hear, so it
  can still find a message someone has deleted since.
- **It doesn't protect a phone or computer that is signed in.** The apps keep Chat unlocked while you are signed in, so
  anyone who can use the app can search these messages. So can someone who takes both the app's files and the keys the
  device keeps for it. Use a screen lock.
- **It has a size limit.** When the file is full, the oldest messages go first. The phone may also clear it to free up
  space. It fills again as you read.

Since v0.74.0, these apps also keep recent messages so that you can
[read them without a connection](/docs/chat#when-you-cant-reach-your-quark), and hold the ones waiting to be sent. The
message text in those files stays locked, and opens only while Chat is unlocked. Signing out deletes them. Kept messages
are dropped after 30 days without an update.

A browser saves none of this for good. It holds messages waiting to be sent until you close the tab. A Linux computer
with no keyring, the system's own store for keys, saves no messages to search or to read.

### Backups

A backup of your Quark copies chat as it is stored, still locked. If chat on a Quark is empty, an admin can bring it
back from a backup drive with **Restore chat** in **Settings → Storage and backups**.

- Chat has to be empty: no messages, and no channel other than `general`. A Quark whose chat already has messages or
  channels refuses the restore and changes nothing. There is no merge.
- It only goes back onto the accounts the backup was taken from. If an account was renamed since, made again in a
  different order, or is still waiting for approval, the restore is refused and nothing changes. The same goes for a
  group that a channel is shared with, if it was renamed or made again.
- If someone's account was deleted since, Quark names them. Their messages come back with no author.
- Each person then unlocks chat with the password they had when the backup was made.
- Restore reads only a backup this same Quark made. Messages in a backup from before v0.72.0 can't be opened any more, so
  make a new backup after you update.
- **Restore chat** brings back the messages. It does not bring back the files attached to them, or anyone's saved
  messages list. If you [bring a lost Quark back](/docs/system/storage-and-backups#bring-a-lost-quark-back) onto a new
  one, the attached files come back too, as long as the backup was made by v0.74.0 or later.
- After a restore, everything shows as unread.

See [Storage and Backups](/docs/system/storage-and-backups).

### Limits to know about

Chat is honest about what it can't protect against yet:

- **In a browser, your Quark serves the app.** The code that locks your messages comes from the Quark it is meant to
  protect you from. The phone and desktop apps don't have this gap.
- **Keys are only as sure as your check.** Your Quark hands out everyone's keys. Your device notices if one changes
  later, but a tampered Quark could give you a false key the very first time. Only
  [comparing safety numbers](/docs/chat#check-that-you-are-talking-to-the-right-person) rules that out, and it can't be
  done in an anonymous channel.
- **A signed-in device can read chat.** The apps keep your keys open while you are signed in. Anyone who can use your
  signed-in phone or computer can read your messages, and search the ones
  [saved on it](/docs/chat#what-your-device-keeps).
- **Nothing proves who wrote a message.** A tampered Quark could replay or reorder messages in a channel, or put a
  different name on one. A member of the channel could also write a message that looks like it came from someone
  else, since every member holds the same key.

## Related

- [Vault](/docs/vault): your passwords, opened with the same sign-in password
- [Users](/docs/users): accounts and groups you can add to a channel
- [Files](/docs/files): where **Save to my files** and a saved poll export end up
- [Storage and Backups](/docs/system/storage-and-backups): backing up your Quark, and **Restore chat**
- [Keyboard Shortcuts](/docs/help/keyboard-shortcuts#chat): sending, bold and italic, mentions and emoji
- [Security Guide](/docs/help/security-guide): passwords, backups, and limits

## Nerd Notes

Checked against quark v0.72.0, by reading its source and docs. Search and chat alerts were checked against v0.73.0.
Nicknames, custom emoji, and messages that wait to be sent were tried in the v0.74.0 web app. Offline reading and
sending in the phone and desktop apps, and labels, were checked in the v0.74.0 source.
Quark's own write-up is
[`docs/chat-security.md`](https://github.com/autobutler-org/quark/blob/v0.74.0/docs/chat-security.md); the user
journeys are
[`docs/user-journeys/chat.md`](https://github.com/autobutler-org/quark/blob/v0.74.0/docs/user-journeys/chat.md). Where
this page and `chat-security.md` differ, `chat-security.md` is right.

**Not a beta any more.** Chat left beta in v0.54.0 (quark #3327). The beta flag registry
(`pkg/util/featureflagutil/registry.go`) is empty, so there is no admin switch for chat and no **Beta features** group
in Settings. `GET /api/v1/settings/features` returns `{"features":[]}`.

**Keys.** Each account has an X-Wing keypair, the hybrid of X25519 and ML-KEM-768, for receiving channel keys, and an
Ed25519 keypair, for signing key grants and channel events. An X25519 public key is still published beside them. All
are made in the app, never on the Quark, and the X-Wing seed is derived from the X25519 one. The two stored seeds
leave the device only wrapped, under a key derived from the login password and again under one derived from the
recovery phrase. One Argon2id run over the password and the account's auth salt is split with HKDF-SHA256: the Quark
is sent only the `authKey` half, and the wrapping keys stay on the device. The vault is wrapped by the same scheme,
per account, with no master password. All of it runs on libsodium in the app.

**Channels and messages.** Each channel has a versioned XChaCha20-Poly1305 key. A member holds a version through a key
grant: the key sealed to their X-Wing key, always 1168 bytes, and signed by the granter (quark #5244). Messages and
reactions are XChaCha20-Poly1305 under the current key, with a random 24-byte nonce, stored as `nonce || ciphertext`.
A message is at most 16 KiB once encrypted; a larger one gets 413. A reaction is padded so every one is the same 104
bytes. When anyone without `read_messages` still holds the current key, the Quark sets `rotationNeeded` and the next
member online makes a new version. A nonce is unique per channel and key version, so re-posting a ciphertext is a 409.
The additional data binds the channel id and key version, not the author or the message id, and there are no
per-message signatures.

**The v0.72.0 reset.** Migration `107_chat_kem_grants` deletes every channel key version, and with it the messages,
reactions, polls, attachment rows and saves sealed under them. Channels, direct messages and members stay, and each
starts again at key version 1. A daily sweep removes the leftover files in `chat-attachments/`. A backup from before holds
only the old 80-byte grants, which the app no longer reads. An account without an X-Wing key gets one the next time an
updated app unlocks its identity, and is not granted channel keys until then.

**Identity verification.** The safety number is 60 digits taken from a BLAKE2b-512 hash of both accounts' ids and public
keys (`ChatCrypto.safetyNumber`), so both sides compute the same one. `ChatIdentityTrustStore` pins each member's X25519,
X-Wing and Ed25519 keys on the device, per Quark and account, on first sight; **Mark verified** marks the pin verified.
Pins are never uploaded. On a mismatch the app keeps the old pin and refuses to seal or accept channel keys with that
member until they are verified again. Anonymous channels are left out, and there is no key transparency log.

**Permissions.** A role is a preset over nine permissions: `read_messages`, `send_messages`, `add_reactions`,
`attach_files`, `mention_everyone`, `delete_messages`, `manage_reactions`, `manage_channel` and `manage_members`.
Viewer is the first; Member the first four; Moderator adds `mention_everyone`, `delete_messages`, `manage_reactions`
and `manage_members`; Owner holds all nine. Only `read_messages` maps to the channel key.

**Edits, replies and typing.** `PUT /api/v1/chat/messages/:id` swaps the ciphertext, key version and nonce in place
and sets `edited_at`; no earlier version is kept. It is allowed for the author alone, while they hold `read_messages`.
A poll or a deleted message is a 409. A quote-reply carries the quoted id inside its ciphertext (`replyTo`), so the
Quark can't tell it from any other message. `POST /api/v1/chat/channels/:id/typing` (no body, 204, needs
`send_messages`) sends `chat_typing` to the channel's other readers. It is never stored or logged.

**Formatting, emoji, stickers and forwards.** All of these live inside the message ciphertext, with no endpoint or table.
The app formats Markdown when it draws a message, and never loads a Markdown image. Emoji travel as plain Unicode. A
sticker message names a pack and an id (`sticker: {pack, id, name}`), and the art ships in the app. A forward is a new
message with `"forwarded": true` and no trace of the source. Each forwarded file is decrypted on the device and sealed
again under a fresh key and id. Forwarding needs `send_messages` in the destination, and `attach_files` when the message
has files. The side-conversation suggestion (`lib/utils/chat_branch_suggestion.dart`) is worked out in memory from
decrypted messages.

**Auto-delete.** `PUT /api/v1/chat/channels/:id/retention` takes `{days}`, 1 to 3650, or 0 for off. It needs
`manage_channel` or an admin; in a direct message, any member of it and nobody else. Members read it as
`retentionDays`. A change records a signed `retention_set` event. An hourly job deletes each message past its period
the way `DELETE /api/v1/chat/messages/:id` does: the ciphertext is wiped, the row stays as a tombstone, and the
attachments, reactions and poll go. It is not secure erasure of the disk.

**Saved messages.** The Quark stores a row per save naming the message and the time, never the text. The routes serve only
the caller's own list, and `chat_saved_changed` goes only to the caller's own sessions.

**Side conversations.** A reply names its root in the clear (`rootId` on the post, `root_id` on the row) and is sealed
with additional data `"quark-chat-msg-v2" || channelId || keyVersion || rootId`, so the Quark can't move it to another
branch. A root that is itself a reply is 409, and a poll in a branch is 400. **Also send to channel** stores a second,
ordinary message; nothing on the Quark ties the two together. `GET /api/v1/chat/messages/:id/replies` pages a branch,
`GET /api/v1/chat/channels/:id/branches` lists the roots with a live reply, and `PUT /api/v1/chat/messages/:id/read`
moves a branch's read marker. A channel message carries `branch` (`replyCount`, `lastReplyAt`, and for the caller
`unreadCount` and `involved`). **Quiet** is drawn by the app a week after the last reply; nothing is hidden or deleted
on the Quark.

**Attachments.** A file is encrypted on the sender's device under its own key, in 64 KiB XChaCha20-Poly1305 chunks.
The file key, the name, the media type and the thumbnail travel inside the message ciphertext. The Quark stores one
ciphertext file per attachment under `chat-attachments/<channel id>/` in the data directory, addressed by a
client-chosen 64-character hex id, and sees its length and which channel and account uploaded it. Attachment ids travel
in the clear with the message, so the Quark can delete the files with it. `PUT` needs `attach_files`; the same id twice
is 409. `GET` honors `Range`. A message names at most 10 attachments, and one attachment is at most 4 GiB of
ciphertext. The image viewer's 20 MiB cap is the app's.

**Polls.** The question and options are in the message ciphertext. A `chat_polls` row holds `closesAt`, `allowChange`,
`anonymous` and `resultsAfterClose` in plaintext, because the Quark enforces them. Each answer is padded to 4 KiB, so
every ciphertext is 4136 bytes. Answering needs `read_messages` and `add_reactions`; a closed poll, or a second answer
with `allowChange` off, is 409. An anonymous answer stores a voter tag,
`HMAC-SHA256(voterKey, "quark-chat-poll-voter-v1" || messageId || userId)`, in place of the account. The key is
`secrets/chat-poll-voter.key` in the data directory (directory `0700`, file `0600`). It is not in the database, a
snapshot, the database dump, or a bundle. The database alone no longer ties an answer to an account; the database and
the key file together do. The running Quark still sees who is answering. Snapshots taken before v0.62.0 still hold the
account ids. Deleting an account removes its anonymous answers.
If the key file is lost, restored answers still count, but nobody's shows as their own, and someone who had answered an
open poll can answer again. The tally is counted on each device.

**Direct messages.** A direct message is a channel of kind `dm`: no name, 1 to 15 other accounts, each with the Member
set. `POST /api/v1/chat/dms` (`{userIds, fromChannelId?}`) answers 200 for an existing one and 201 for a new one;
`dm_key` stores the sorted account ids. Rename, delete, member changes, slow mode and `hideHistory` are 400. An admin
outside one gets 404 on every route, it is left out of `GET /api/v1/chat/channels?all=1`, and its events skip them.
**Add people** opens a new direct message and sets `forked`.

**Anonymous channels.** Created with `anonymous: true`; the flag never changes. Each account gets a per-channel
pseudonym (a random negative id) and an alias in `chat_channel_pseudonyms`. A member without `manage_members` is
served pseudonyms and aliases only. An admin, and a holder of `manage_members`, get the account beside `pseudonymId`
and `alias`, and may rename any alias with `PUT /api/v1/chat/channels/:id/members/alias`; every member may rename
their own. Message authors, reactions, poll answers, grants and events carry the pseudonym for every viewer. The app
derives a separate X-Wing, X25519 and Ed25519 set per anonymous channel from the account's seeds and the channel id
(HKDF-SHA256) and publishes the public halves with `PUT /api/v1/chat/channels/:id/keys/me`, so members can't link a
pseudonym to an account through public keys. The Quark holds the pseudonym's row beside its account, and a database or
a backup carries that table. The full list of what this does not hide is in `chat-security.md`, "What it does not
hide".

**Slow mode and hidden history.** `PATCH /api/v1/chat/channels/:id` takes `slowModeSeconds` (0 to 21600) and
`hideHistory`; both need `manage_channel` or an admin. A post sooner than the limit after the caller's previous one in
the channel, a branch reply or a since-deleted message included, is 429 with `Retry-After` and is not stored. Admins
and holders of `manage_channel` or `delete_messages` are exempt. The channel list carries `slowModeSeconds`,
`slowModeExempt` and `nextPostAt`. With `hideHistory` on, `chat_channel_joins` records the first key version each
member may hold. A newcomer sets `rotationNeeded`, is pending only for versions from their join point on, and a grant
of an earlier version is refused with 400. The Quark serves them only messages sealed from their join point on.
Messages sent between the join and the rotation stay closed to them. Turning it off drops every join point.

**Search.** In a browser, search runs in memory over the decrypted messages a channel has loaded, and writes nothing to
disk. On phones and desktops it runs over a saved index (`ChatSearchIndexController`, since v0.73.0, quark #5262): the
text, author id, time and id of each message the app opened, with a sticker's name or a poll's question in place of
text.

- **The file:** one per Quark, in the app's cache directory, sealed whole with XChaCha20-Poly1305 and named by a hash of
  the host.
- **The key:** keyed BLAKE2b over the unlocked chat identity's seeds, under 32 random bytes held in the platform keystore
  for this device only (`ChatCrypto.searchIndexKey`). The file, even with those bytes, opens nothing without the
  identity. The native apps keep the identity's seeds in the same keystore while signed in, so the keystore and the
  app's files together do open it.
- **Limits:** about 4 million characters (`ChatConfig.searchIndexMaxChars`), oldest dropped first. With no working
  keystore, nothing is saved and search works as in a browser.
- **Staying current:** `chat_message_deleted` and `chat_message_edited` drop the old text. Opening search compares the
  saved messages with the Quark's, so events missed while away are caught. Loading the channel list drops channels the
  account can no longer read, and messages past a channel's auto-delete period.
- **Requests:** no route takes the index or a query. **Save older messages** pages through
  `GET /api/v1/chat/channels/:id/messages`.

**Offline.** Since v0.74.0, quark #5430 and #3702.

- **Reading:** the phone and desktop apps keep the channel list and, for each opened channel, its members, the account's
  key grants and its newest 500 messages, in the app's cache directory. Messages stay as the ciphertext the Quark
  served. Each file is sealed again under a key that needs both 32 random bytes from the platform keystore and the
  unlocked chat identity. The limits are 30 days and 50 MiB for an account.
- **Sending:** a waiting message is encrypted under the channel key when it is written, and its files under keys of their
  own, in the app's support directory. A browser holds them in `sessionStorage`.

**Nicknames, labels and custom emoji.** `PUT /api/v1/chat/nickname` sets the caller's own nickname, and
`GET /api/v1/chat/nicknames` lists them. `DELETE /api/v1/chat/nicknames/:userId` is for admins. An alias in use in an
anonymous channel is refused as a nickname with the same words as a taken name. `/api/v1/chat/emoji` lists, serves and
adds emoji, and only an admin may `DELETE` one. A message holds only the name, inside its ciphertext. The app downloads
every emoji when Chat opens, so a request never tells the Quark which one a message uses.

**Alerts.** `ChatAlertsController` (since v0.73.0, quark #5259) raises local notifications on iOS and Android from
`chat_message_created` on `/api/v1/events`. Since v0.75.0, Quark also supports periodic background sync on Android and
iOS, an opt-in Android foreground service ("Instant chat alerts") for closed-app delivery, and a stateless wake-ping
relay (`cmd/push-relay`, default `https://push.autobutler.org`, disable with `QUARK_PUSH_RELAY_URL=off`) backed by a
push token registry and wake-summary endpoint under `/api/v1/push/*`. iOS APNs registration and a
`NotificationServiceExtension` are in the tree, pending Apple Developer Portal provisioning in `project.pbxproj`. The
relay carries only an empty wake ping — never message ciphertext or plaintext. Mutes, mentions-only settings, and Do Not
Disturb are stored in `PUT /api/v1/settings/me`, in plaintext.

**v0.75.0 Chat routes (under `/api/v1/chat`):** pinned messages (`/channels/:id/pins`), channel areas (`/areas`),
channel resources (`/channels/:id/resources`), admin overview (`/admin/overview`), and system notices
(`/channels/:id/notices`). Scheduled messages and message reminders live on-device.

**Mentions and unread counts.** A mention is only the text `@name` inside the ciphertext. The app finds it after
decrypting, so the Quark never learns who was mentioned. `@everyone` is honored by each reader's app only when the
author holds `mention_everyone`; the Quark stores that permission and can't enforce it. Read markers are a message id
per account per channel, and per account per side conversation; `GET /api/v1/chat/channels` carries `unreadCount`,
`branchUnreadCount` and `otherBranchUnreadCount`. The "@" count is worked out on the device, from the newest page of
each unread channel.

**Rate limits.** Posting a message, creating a key version, uploading grants and moving a read marker are each limited
per account and per route: a burst of 100, then 10 a second (`ChatWriteRate`, `ChatWriteBurst` in `pkg/util/deputil`).
Over that is a 429. The limits live in memory and reset when the Quark restarts. Slow mode is a separate 429.

**API.** Everything is under `/api/v1/chat` (`internal/server/api/v1/chat/`). The only admin-only route is
`POST /chat/channels/:id/keys/regenerate`, and a channel the caller may not see is a 404.

- `GET` / `POST /api/v1/chat/channels` (`?all=1` for an admin's full list; create takes `anonymous`), and `PATCH` /
  `DELETE /api/v1/chat/channels/:id`
- `GET` / `PUT` / `DELETE /api/v1/chat/channels/:id/members`, and `PUT /api/v1/chat/channels/:id/members/alias`
- `PUT /api/v1/chat/channels/:id/retention`
- `POST /api/v1/chat/dms`
- `GET` / `PUT /api/v1/chat/keys/me` and `GET /api/v1/chat/keys/:userId`
- `GET` / `POST /api/v1/chat/channels/:id/keys`, `GET .../keys/pending`, `POST .../keys/grants`,
  `DELETE .../keys/grants/:version?format=2` (a recipient rejecting their own grant), and `PUT .../keys/me` (anonymous
  channels)
- `POST /api/v1/chat/channels/:id/keys/regenerate` (admin, and the admin must hold `read_messages`; another member
  gets 403). It makes the next key version even when `rotationNeeded` is false, and shares the key-version rate limit.
- `GET /api/v1/chat/channels/:id/events` and `PUT .../events/:eventId/signature`
- `GET` / `POST /api/v1/chat/channels/:id/messages` (`?before=<id>&limit=50`, or `?after=<id>`; a post takes `rootId`
  and `poll`)
- `PUT` / `DELETE /api/v1/chat/messages/:id`
- `PUT` / `DELETE /api/v1/chat/messages/:id/saved`, and `GET /api/v1/chat/saved` (`?before=<save id>&limit=50`)
- `GET /api/v1/chat/messages/:id/replies`, `GET /api/v1/chat/channels/:id/branches`
- `POST /api/v1/chat/messages/:id/reactions` and `DELETE /api/v1/chat/reactions/:id`
- `PUT /api/v1/chat/messages/:id/answer`, `GET /api/v1/chat/messages/:id/answers`,
  `POST /api/v1/chat/messages/:id/close`
- `PUT` / `GET /api/v1/chat/channels/:id/attachments/:attachmentId`
- `PUT /api/v1/chat/channels/:id/read` and `PUT /api/v1/chat/messages/:id/read`
- `POST /api/v1/chat/channels/:id/typing`

**Backups.** A snapshot stores one PostgreSQL dump, `postgres_backup.dump`, inside the backup drive's restic
repository, with a `.mac` that binds the dump to this Quark. Chat tables in that dump are ciphertext. Read markers
and the poll voter key in `secrets/` are not copied. Since v0.74.0 the ciphertext files under `chat-attachments` are in
the snapshot too, and restoring a lost Quark puts them back.
`POST /api/v1/storage/devices/snapshot-backup/restore-chat` (admin, body `{deviceSerial, run, password}`, where
`password` is the admin's auth key) restores chat from that dump into an empty chat only: a chat with messages or
channels other than `general` gets 409. An account matches only with the same id and username; any other clash, or a
matched account still pending approval, refuses the whole restore with 409. A backup another Quark wrote, one changed
since, or one with no `.mac` is refused.

**Known gaps** (from `docs/chat-security.md`, "What it doesn't protect against"): a public key
swapped before first contact is caught only by comparing safety numbers; the web app's crypto code is served by the
Quark; to a device that has never signed in to an account there, a compromised Quark can claim the account is `legacy`
and get its raw password once; phrases made before #2783 are six words (48 bits); and the native apps keep the
unwrapped seeds in the platform keystore while signed in. Together with the app's files, those also open the saved
search index.
