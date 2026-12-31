# Offline verification

1. Run `build-standalone.bat` once while online so the pinned FFmpeg release assets can be downloaded and cached.
2. Disconnect the network.
3. Open `dist/index.html` directly from Explorer.
4. Convert a short video to GIF and WebP.
5. Confirm both results preview and save successfully.
6. Open DevTools Network before each conversion and confirm there are no requests.
7. Repeat with `dist/index.self-extract.html`.

To rebuild offline, keep the cached checksums and archives under `.cache/ffmpeg-wasm-builder-v<version>/` for the version pinned in `ffmpeg.config.json`.

In Playwright's Linux WebKit 26.0 and 26.5, a page opened via `file://` can display the video but fail with `NotReadableError` when a worker reads the file. Test conversion and download in addition to preview. For offline conversion on these systems, open the same HTML in Chromium or Firefox.
