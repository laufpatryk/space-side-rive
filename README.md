# Space Side for Rive Web

**English** · [Polski](PRZECZYTAJ.md)

![Classic Rive split on the left. With Space Side, view 1 fills the left column and the timeline sits below view 2.](docs/layout.svg)

Space Side is an experimental Chrome extension that adds new layouts for multiple
views to the [Rive](https://rive.app) web editor (`editor.rive.app`). It lets you place
views side by side at a width you choose, move Hierarchy between them,
or detach the leftmost view into its own window, for example on a second monitor.

> Unofficial community tool. It is not made, endorsed or supported by Rive.
> Save your work before you try it.

Installation: see [INSTRUCTION.md](INSTRUCTION.md).

## Features

- **Side layout.** The left view runs the full height of the editor and the right view
  sits above the Timeline. Set the left view's width with the slider, by typing a
  value, or by dragging the divider in Rive.
- **Split on the right.** Add or close views on the right while keeping the leftmost view in place or detached.
- **Hierarchy between the views.** Move the whole Hierarchy column between the two editors.
- **Detach the leftmost view.** Open that view in a separate window. That window has its
  own zoom bar, a Fit button and a Dock button. Closing it restores the
  previous layout.
- **View position after a layout change.** Rive keeps the artboard at the same place
  on the screen when a view moves, so it could end up outside the view. Choose
  what happens instead:
  - *Keep centre* (default): the scene stays centred in its view.
  - *Fit artboard*: the artboard is fitted to each view.
  - *Rive default*: no correction.
- **Setup hint.** Space Side needs at least two side-by-side views. Until there are two, the panel shows
  which icon to click in Rive.
- **Saved settings.** The width, Hierarchy option, view position and
  language are remembered on your computer.
- **Polish and English interface.**
- **Restore** returns to Rive's own layout at any time. Every page reload also
  starts with Rive's layout.

## Keyboard shortcuts

In the main editor:

| Shortcut | Action |
| --- | --- |
| `Ctrl + Shift + F8` | Turn the side layout on or off |
| `Ctrl + Alt + Shift + F8` | Side layout with Hierarchy between the views |
| `Ctrl + Shift + F9` | Detach the leftmost view, or dock it back |
| `Ctrl + Alt + Shift + F10` | Reload the extension (for development) |

In the detached window:

| Input | Action |
| --- | --- |
| `Space` | Play or pause the animation |
| `Space` + left drag, or middle drag | Pan |
| `Ctrl` + mouse wheel | Zoom around the cursor |
| `F` | Fit the artboard |
| Arrow keys (`Shift` for 10 px) | Move the selection by 1 px |
| `Ctrl + Z`, `Ctrl + Shift + Z` / `Ctrl + Y` | Undo and redo |

Other shortcuts and menus may still need the main editor window.

## Compatibility

- Google Chrome or another Chromium browser with Manifest V3.
- Rive Web editor builds **571** and **gh1-2**. The panel shows the detected build.
  When Rive publishes a new build, the extension switches itself off until it is
  updated.

## How it works

The extension runs on `editor.rive.app` only. While the page loads, it identifies
the editor's widget classes and extends the methods that build the layout. The
detached view is a second Flutter view of the same editor, with its own drawing
surface.

It does not record the screen, simulate the mouse or send data anywhere, and it
contains no Rive code. It uses `storage` to remember settings locally and access to
`https://editor.rive.app/*` to identify the editor tab before reloading it.

This relies on the editor's internal code, not on a public API. Any Rive update
can break it.

## Known limitations

- Before changing projects, closing the leftmost view,
  dock the detached window and choose Restore.
- The view position correction applies only to layout changes made by Space Side.
  Dragging dividers, resizing the browser window and Rive's own layout commands
  behave as in Rive.
- After you update or reload the extension, save your work and reload the Rive tab.
  Chrome does not inject the new version into tabs that are already open.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension manifest (Manifest V3) |
| `layout.js` | Layouts, detached view and view position logic, runs in the editor page |
| `bridge.js` | Connects the panel and saved settings to the editor page |
| `popup.html`, `popup.js` | Extension panel |
| `reload.js` | Reloads the extension on the development shortcut |
| `_locales/` | Extension description in English and Polish |
| `LICENSE` | License (The Unlicense) |

## License

Public domain under [The Unlicense](LICENSE). You may copy, modify, publish
and use it for any purpose, with no conditions.

## Author

[Design by BetterWEB Patryk Lauf](https://github.com/laufpatryk)

## Stacked views

Drag a Space tab to the bottom edge of a view. The left column uses the full height and the right column fits above the timeline. Keep a single view on the left to detach it.
