# Installing Space Side in Chrome

**English** · [Polski](INSTRUKCJA.md)

## Install

1. Download this repository: **Code → Download ZIP**. Unpack it to a permanent folder.
   Chrome loads the extension from this folder, so don't delete or move it.
2. In Chrome, open `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Optional: pin Space Side with the puzzle icon on the toolbar.
6. Open [editor.rive.app](https://editor.rive.app), or reload the tab if it is already open.

## First use

1. Open a project in **Animate**. Click the extension icon in Chrome.
2. Select **Space Side layout**. Changes apply immediately. With one view, the timeline fills the right column. With multiple columns, it sits below the right views.
3. With two view columns, drag the divider to adjust their width. With one view, use **Hierarchy between view and timeline**.
4. Choose **Open extra window** for a second monitor. If Chrome blocks it, click inside Rive and press `Ctrl + Shift + F9`. Use **Fit** or `F` to bring the artboard into view.
5. Choose **Classic Rive layout** to restore the native arrangement. **Reset** also closes the extra window, restores the toolbar and resets the column settings. Language, contrast and text size are separate preferences.

## Rive toolbar

The icons appear when the editor is ready. Hide them with **Rive toolbar controls** in the panel.

- **Left view button (+)** — Choose **Use existing** to move the first view left without adding a view. Click again to restore the classic layout. **Create new** (default) adds a view on the left while keeping existing divisions on the right. Click − to remove the added view. If the left column contains a group or extra tabs, the button can return to the classic layout while preserving those views.
- **Hierarchy** — Move the column between views. Closing the last view above the timeline keeps Hierarchy between the left view and the full-height timeline.
- **Extra window** — Open or close an additional view of the same project.

Use Rive’s split control inside a view, or drag a Space tab to the bottom edge to stack views. To adjust text size, choose one of the three A buttons (14, 16 or 18 px). **High contrast** changes the panel only.

## Update and troubleshooting

1. Replace the extension files in the original folder, including `popup.css`.
2. Open `chrome://extensions` and click the reload icon on Space Side.
3. Reload each open Rive tab. If the panel reports no connection, use **Reload page** on the editor tab or press F5.

If the editor build is unsupported, check for a compatible extension update. To uninstall, select **Remove** on `chrome://extensions` and reload the Rive tab.

[Shortcuts and compatibility](README.md#keyboard-shortcuts)
