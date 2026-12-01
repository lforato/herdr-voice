# Voice for Herdr

Local, live voice-to-text for Herdr, copied to your clipboard. Press ⌘⇧M, talk, press ⌘⇧M
again: the transcript is copied to your clipboard (nothing is pasted). Transcription
runs on your Mac with Parakeet TDT v3 (parakeet-mlx) and Silero VAD; nothing is
sent anywhere.

![Voice](preview.png)

See [RECIPE.md](RECIPE.md) for the full behavior and how it's built.

## Requirements

macOS on Apple silicon, Herdr, [Homebrew](https://brew.sh) and [uv](https://docs.astral.sh/uv/).

```sh
brew install ffmpeg
uv tool install parakeet-mlx --with onnxruntime
# The speech model, about 2.5 GB, downloaded once:
HF_HUB_DISABLE_XET=1 ~/.local/share/uv/tools/parakeet-mlx/bin/hf download mlx-community/parakeet-tdt-0.6b-v3
```

## Install

Ask your Herdr agent to add this mod from its GitHub URL, or by hand:

1. Copy `mods/voice` (and `mods/voice-button` for the mic button) into
   `~/.config/herdr-app/mods/`.
2. Merge `keys.json` into `~/.config/herdr-app/keys.json`.
3. `herdr-app check ~/.config/herdr-app/mods/voice`
4. Press ⌘⇧M. macOS asks once for microphone access.

### Mic button (optional)

The button floats over the terminal area, so it goes in a layout. Clone your
layout (`herdr-app do layout.clone`), and in the clone add this to the block
that shows terminals (`"id": "main"` in Herdr's `main` layout):

```json
"floating": [
  { "id": "voice-button", "content": { "mod": "voice-button" }, "edge": "bottom", "align": "end" }
]
```

## What it runs

The mod runs programs on your Mac: `ffmpeg` (microphone), parakeet-mlx's Python
with `mods/voice/live.py` (transcription), and `pbcopy`, `kill` and `ps`. It
writes temporary files under `~/Library/Caches/herdr-voice/` and deletes them
when done. It makes no network requests.

## Credits

- Based on [herdr-dictate](https://github.com/georgeaf18/herdr-dictate) by George Almonte (MIT); this version copies to the clipboard instead of pasting.
- [parakeet-mlx](https://github.com/senstella/parakeet-mlx) and NVIDIA's Parakeet TDT 0.6B v3
- [Silero VAD](https://github.com/snakers4/silero-vad) (MIT, bundled in `mods/voice/models/`)

MIT licensed.
