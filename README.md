# Space Side for Rive Web

**English** · [Polski](PRZECZYTAJ.md)

![Classic Rive split on the left. With Space Side, view 1 fills the left column and the timeline sits below view 2.](docs/layout.svg)

Space Side adds a full-height side column and an extra editing window to the [Rive web editor](https://editor.rive.app). Scrub the timeline in the main window to see the same frame on a second monitor. Each view has its own zoom and pan.

**[Install in Chrome](INSTRUCTION.md)** · [Keyboard shortcuts](#keyboard-shortcuts) · [Compatibility](#compatibility)

## Layouts

- **One view** — Choose Space Side in Animate to place the view on the left and the full-height timeline on the right.
- **Multiple views** — The left column spans the editor height. The right views share the space above the timeline. Drag the divider to adjust the width or move Hierarchy between columns.
- **Extra window** — Open another editable view without removing any existing view. Close it to keep working in the main editor.

![Space Side panel with the side layout selected](docs/panel-en.png)

The three controls on the Rive toolbar move an existing view or create a new one on the left, move Hierarchy and toggle the extra window. The [user guide](INSTRUCTION.md) covers splitting, resetting and updating.

## Keyboard shortcuts

| Main editor | Action |
| --- | --- |
| `Ctrl + Shift + F8` | Toggle the side layout with Hierarchy on the left |
| `Ctrl + Alt + Shift + F8` | Toggle the side layout with Hierarchy between columns |
| `Ctrl + Shift + F9` | Open or close the extra window |
| `Ctrl + Alt + Shift + F10` | Reload the extension for development, then reload the Rive tab |

| Extra window | Action |
| --- | --- |
| `Space` | Play or pause |
| `Space` + drag or middle-button drag | Pan |
| `Ctrl` + wheel | Zoom around the pointer |
| `F` | Fit the artboard |
| Arrow keys or `Shift` + arrow keys | Move the selection by 1 or 10 px |
| `Ctrl + Z` / `Ctrl + Shift + Z` or `Ctrl + Y` | Undo / redo |

## Compatibility

Experimental, unofficial Chrome extension (Manifest V3) for Rive Web builds **571** and **gh1-2**. It depends on internal Flutter widget classes. A Rive update can break compatibility. The panel footer shows the extension version. Some commands require focus in the main editor. Close the extra window before changing projects.

## Privacy and implementation

The extension runs on `editor.rive.app`. It creates a second Flutter view in the same editor session. It does not record the screen or send project data to an external service. Chrome stores preferences locally. Site access lets Space Side integrate with the editor and reload the Rive tab on request.

- `layout.js` extends the editor layout and handles the extra window.
- `bridge.js` connects the toolbar, settings and editor. `reload.js` handles extension reloads.
- `popup.html`, `popup.css` and `popup.js` implement the panel. Chrome shows the English description from `manifest.json`.

## Contributors

- [Patryk Lauf · BetterWeb](https://github.com/laufpatryk) — design and project lead
- OpenAI Codex — implementation, testing and documentation assistance

Released into the public domain under [The Unlicense](LICENSE).
