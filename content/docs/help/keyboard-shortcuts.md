---
title: Keyboard Shortcuts
description: Every keyboard shortcut in Quark, grouped by where you are
navigation:
  title: Keyboard Shortcuts
  order: 4
---

# Keyboard Shortcuts

These are the shortcuts Quark has today, grouped by where you are. Outside these places, Tab and Shift+Tab move between
controls, and Enter or Space presses the one that has focus.

**Ctrl/⌘** means Ctrl on Windows, Linux, and Android, and ⌘ (Command) on a Mac or iPad. In Docs, Sheets, and Slides,
Quark accepts either key on any keyboard. **Alt** is Option (⌥) on a Mac.

---

## Photo viewer

Press **?** in the photo viewer to see this list in the app. On a computer, the keyboard button in the top bar opens it
too.

| Keys     | Action                                            |
| -------- | ------------------------------------------------- |
| ← →      | Previous / next photo                             |
| F        | Toggle favorite                                   |
| R        | Rotate 90° clockwise                              |
| I        | Show or hide info panel                           |
| Ctrl/⌘+C | Copy the photo to the clipboard, in a web browser |
| Esc      | Close the viewer                                  |
| ?        | Show the shortcuts list                           |

The list in the app does not show Ctrl/⌘+C.

## Photos

| Keys     | Action                                                         |
| -------- | -------------------------------------------------------------- |
| Ctrl/⌘+C | Copy the one selected photo to the clipboard, in a web browser |
| Esc      | Leave selection mode, or close the search field if it is open  |

With the timeline at the edge of the grid in focus, ↑ ↓ (or ← →, Page Up, Page Down) move a month at a time, and
Home and End jump to the first and last month.

## Photo slideshow

These work while a slideshow is playing in the app.

| Keys  | Action                |
| ----- | --------------------- |
| ← →   | Previous / next photo |
| Space | Pause or play         |
| Esc   | Leave the slideshow   |

## Photo editor

These work in **Adjust light and color**.

| Keys           | Action                                    |
| -------------- | ----------------------------------------- |
| Ctrl/⌘+Z       | Undo                                      |
| Ctrl/⌘+Shift+Z | Redo                                      |
| `\`            | Switch between your edit and the original |

## Files

| Keys | Action                                     |
| ---- | ------------------------------------------ |
| Esc  | Close the search field while you are in it |

## Video player

These work while a video is open in the viewer.

| Keys  | Action                  |
| ----- | ----------------------- |
| Space | Play / pause            |
| ←     | Back 10 seconds         |
| →     | Forward 10 seconds      |
| ?     | Show the shortcuts list |

## 3D model viewer

STL, OBJ, and PLY files open in a 3D viewer. Click the model first so it has focus.

| Keys         | Action                  |
| ------------ | ----------------------- |
| Arrow keys   | Turn the model          |
| Shift+arrows | Move the model          |
| + (or =), -  | Zoom in, zoom out       |
| 0 or Home    | Reset the view          |
| W            | Turn wireframe on / off |

## Docs

| Keys      | Action                             |
| --------- | ---------------------------------- |
| Ctrl/⌘+F  | Open or close the find bar         |
| Esc       | Close the find bar                 |
| Tab       | In a code block, indent the code   |
| Shift+Tab | In a code block, remove one indent |

### Formatting as you type

Type these at the start of an empty line, then a space, and the line changes format:

| Type          | You get       |
| ------------- | ------------- |
| `1.`          | Numbered list |
| `-` `*` `+`   | Bullet list   |
| `#`           | Heading 1     |
| `##`          | Heading 2     |
| `###`         | Heading 3     |
| `>`           | Quote         |
| `[]` or `[ ]` | Checkbox      |

Three backticks (` ``` `) on an empty line start a code block. Inside a line, `**bold**`, `__bold__`, `*italic*`,
`~strike~` (one tilde on each side), and `` `code` `` format as you finish typing them.

### Moving and deleting text in a browser

In the web app, Docs uses the text-editing keys of your system:

| On a Mac    | Elsewhere      | Action                                   |
| ----------- | -------------- | ---------------------------------------- |
| ⌥+← →       | Ctrl+← →       | Move one word                            |
| ⌘+← →       | Alt+← →        | Move to the start or end of the line     |
| ⌘+↑ ↓       | Ctrl+Home/End  | Move to the start or end of the document |
| ⌥+Backspace | Ctrl+Backspace | Delete the word before the cursor        |
| ⌘+Backspace | Alt+Backspace  | Delete to the start of the line          |

Add Shift to a move to select the text it passes over.

## Sheets

### Moving around

| Keys            | Action                         |
| --------------- | ------------------------------ |
| Arrow keys      | Move one cell                  |
| Tab / Shift+Tab | Move right / left              |
| Home / End      | First / last column in the row |
| Ctrl/⌘+Home     | First cell of the sheet        |
| Ctrl/⌘+End      | Last cell of the sheet         |

### Editing

| Keys                       | Action                                         |
| -------------------------- | ---------------------------------------------- |
| Start typing               | Replace the cell's contents with what you type |
| F2                         | Edit what is already in the highlighted cell   |
| Enter                      | Edit the highlighted cell, or finish the edit  |
| Esc                        | Cancel the edit and keep the old value         |
| Delete / Backspace         | Clear every selected cell                      |
| Ctrl/⌘+Z                   | Undo                                           |
| Ctrl/⌘+Y or Ctrl/⌘+Shift+Z | Redo                                           |

### Selecting, copying, and filling

| Keys             | Action                                      |
| ---------------- | ------------------------------------------- |
| Shift+arrows     | Grow or shrink the selection                |
| Ctrl/⌘+A         | Select every cell                           |
| Ctrl/⌘+C / X / V | Copy, cut, paste                            |
| Ctrl/⌘+D         | Fill down from the selection's top row      |
| Ctrl/⌘+R         | Fill right from the selection's left column |

Copy and paste use tab-separated text, so you can paste to and from Google Sheets and Excel. In a browser that needs
Quark's address to start with `https://`, which is how setup connects you.

### Rows and columns

| Keys                      | Action                                  |
| ------------------------- | --------------------------------------- |
| Ctrl/⌘ and + (or =)       | Insert a row above the highlighted cell |
| Ctrl/⌘ and -              | Delete the selected rows                |
| Ctrl/⌘+Shift and + (or =) | Insert a column before it               |
| Ctrl/⌘+Shift and -        | Delete the selected columns             |

### Formulas

While you type a formula, a list of matching functions appears.

| Keys or pointer   | Action                                          |
| ----------------- | ----------------------------------------------- |
| ↑ ↓               | Move through the function list                  |
| Tab or Enter      | Pick the highlighted function                   |
| Esc               | Close the list (press again to cancel the edit) |
| Click a cell      | Insert its reference, such as `B2`              |
| Drag across cells | Insert the range, such as `B2:D9`               |

## Slides

Press **?** or **F1** in the slide editor to see the full list in the app, with a search box.

| Keys                     | Action                                          |
| ------------------------ | ----------------------------------------------- |
| Ctrl/⌘+Z                 | Undo                                            |
| Ctrl/⌘+Shift+Z or Ctrl+Y | Redo                                            |
| Ctrl/⌘+C / X / V         | Copy, cut, paste                                |
| Ctrl/⌘+D                 | Duplicate the selection                         |
| Delete / Backspace       | Delete the selection                            |
| Arrow keys               | Nudge the selection (add Shift to move further) |
| Tab / Shift+Tab          | Select the next / previous element              |
| Enter or F2              | Edit the selected text box or table cell        |
| Esc                      | Finish editing, or clear the selection          |
| Ctrl/⌘+B / I / U         | Bold, italic, underline while editing text      |
| Ctrl/⌘+] / [             | Bring forward / send backward                   |
| Ctrl/⌘+Shift+] / [       | Bring to front / send to back                   |
| Ctrl/⌘+G                 | Group the selection                             |
| Ctrl/⌘+Shift+G           | Ungroup                                         |
| Ctrl/⌘+F                 | Find                                            |
| Ctrl/⌘+H                 | Find and replace                                |
| Enter / Shift+Enter      | In the find bar, next / previous match          |

In a table, the arrow keys move between cells, Shift+arrows grow the cell selection, and Tab moves to the next cell.
With a chart selected, Enter opens its data. After you tap a thumbnail in the slide panel, the arrow keys move between
slides.

While presenting:

| Keys                           | Action             |
| ------------------------------ | ------------------ |
| → , Space, Page Down, or Enter | Next slide         |
| ← , Page Up, or Backspace      | Previous slide     |
| Home / End                     | First / last slide |
| F                              | Toggle fullscreen  |
| Esc                            | End the show       |

## Calendar

In Week and Day view, focus an event with Tab, then:

| Keys          | Action                                        |
| ------------- | --------------------------------------------- |
| Alt+↑ ↓       | Move the event 15 minutes earlier / later     |
| Alt+← →       | Move the event a day earlier / later          |
| Alt+Shift+↑ ↓ | Make the event end 15 minutes earlier / later |
| Esc           | Cancel a drag before you let go               |
| Ctrl/⌘+Z      | Undo the last move                            |

## Chat

| Keys        | Action                            |
| ----------- | --------------------------------- |
| Enter       | Send the message, on any keyboard |
| Shift+Enter | Start a new line                  |
| Ctrl+B      | Make the selected words bold      |
| Ctrl+I      | Make the selected words italic    |

On a Mac, use Cmd in place of Ctrl.

On a phone's on-screen keyboard, the Enter key is a send button.

Type `@` to mention someone. A list of names appears: ↑ ↓ move through it, Tab or Enter picks a name, and Esc closes it.
Type `:` and two letters of an emoji's name for the same kind of list.

---

## Related

- [Accessibility](/docs/help/accessibility) — large text, screen readers, high contrast, and reduced motion

## Nerd Notes

Checked against quark v0.70.0 for the photo viewer, Photos, the slideshow, the photo editor, the video player, and
Sheets, by reading their `LogicalKeyboardKey` and `SingleActivator` handlers. The photo editor shortcuts are the same
as at v0.69.0. The other sections were last checked against v0.56.2.

- Slides: `lib/utils/slide_shortcuts.dart` is the list the in-app dialog shows, documented in Quark's
  [`docs/slides-keyboard-shortcuts.md`](https://github.com/autobutler-org/quark/blob/main/docs/slides-keyboard-shortcuts.md).
  Find and replace is `lib/widgets/slides/find/slide_find_shortcuts.dart`; presenting is
  `lib/widgets/slides/present/slide_present_shortcuts.dart`.
- Chat: `packages/quark_widgets/lib/src/chat/quark_message_composer.dart`. Since quark #3340, a hardware Enter sends on
  every platform, and the on-screen keyboard's action is Send. Chat was last checked against v0.72.0.
- Calendar: `packages/quark_widgets/lib/src/calendar/calendar_time_grid/time_grid_event_mover.dart`.
- Docs text keys: `lib/utils/editor_shortcuts.dart`. Sheets: `packages/data_table/lib/src/data_sheet/`. The 3D viewer:
  `packages/quark_widgets/lib/src/model_viewer/quark_model_viewer.dart`.
- Photos: `_handleKey` in `lib/pages/image_viewer_page.dart`, the bindings in `lib/pages/photos_page.dart` and
  `lib/pages/slideshow_page.dart`, and `packages/quark_widgets/lib/src/photos/photo_edit_shortcuts.dart` and
  `photo_timeline_scrubber.dart`.
- Sheets: typing on a cell replaces its text since quark #4393. The package's own list is
  `packages/data_table/lib/src/data_sheet/keyboard_shortcuts.md`.
- Video player: `_handleKey` in `lib/widgets/video_viewer/video_surface_with_controls.dart` (skip is 10 seconds).
