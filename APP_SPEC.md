# APP_SPEC.md

## 1. Product identity

- **Name:** Video to GIF / WebP / 動画をGIF / WebPに変換
- **Repository:** `ttomohisa/htmlapps-video-to-gif-webp`
- **Version:** `1.0.8`
- **Purpose:** Convert a chosen range of a local video into an animated GIF or animated WebP without uploading the source file.
- **Primary users:** Smartphone and desktop users who need a short animation for chat, documentation, social posts, issue reports, or web pages.
- **Release artifacts:** `dist/index.html` and `dist/index.self-extract.html`

## 2. Core user flow

1. Open the page locally or through GitHub Pages.
2. Select or drop a video.
3. Preview the video when the browser can play it.
4. Choose the start and end with the trim controls or current playback position, or select **Use full video** when its duration is known.
5. Choose GIF or WebP, output width, FPS, and a simple quality preset.
6. Optionally open advanced settings for GIF colors/dithering or WebP quality/compression/lossless mode.
7. Create the animation locally with the pinned FFmpeg 9 WASM profile.
8. Preview, rename, save, or share the result.

## 3. Functional requirements

- Accept local video files via file picker and drag/drop. Keep the phone's **Choose from files** picker unrestricted so it can bypass the media gallery. Check the selection before changing the source, using known video extensions when the device omits the media type.
- Never upload the input or output.
- Use `video-to-gif` and `video-to-webp` from FFmpeg WASM Builder v1.10.1.
- Vendor/embed release assets at build time. Do not fetch FFmpeg assets during app runtime.
- Keep the source `File` as WORKERFS input; do not copy the full input video to MEMFS before conversion.
- Inflate/load only the selected output format's gzip core.
- Offer **Use full video** / **動画全体を選択** to select 0 through a finite positive known duration, rounded to the existing millisecond precision, and pause/seek the preview to the beginning without starting conversion. Keep the initial first-five-seconds default. Disable and guard the shortcut without a source/usable duration and during conversion.
- Lock all trim-mutating controls during core loading and encoding. Use one captured validated range for encoder arguments, duplicate signature, and requested duration; late preview metadata must not reset that in-flight range. Restore controls after success or failure.
- Support trim start/end and current-position-to-start/end. The preview exposes only play/pause; seeking belongs to the thumbnail timeline.
- Support width presets 320/480/720/original plus custom integer width 16–4096px, and FPS presets 10/15/20/30 plus custom integer FPS 1–60.
- Support light/standard/high quality presets.
- GIF advanced settings: 16-256 colors and supported dither modes.
- WebP advanced settings: quality 0-100, compression 0-6, and lossless mode.
- Show output preview, byte size, duration/settings summary, editable filename, Save, and Web Share when supported.
- Preserve Japanese/English switching without reload. The header action shows `EN` in Japanese and `JA` in English, with a target-language accessible name and tooltip localized to the current UI language. Keep the Japanese privacy badge exactly `完全ローカル処理`, the equivalent English privacy badge `Fully local processing`, and localized Help labels.
- Light-only UI.
- Provide help as “使い方と注意事項” from the upper-right `?` button.
- Use an in-app confirmation for unusually heavy settings and for repeating an identical conversion when a result already exists.
- Confirm **Remove** and any source replacement that would discard a result. Cancelling keeps the current source, trim and downloadable result. After removal, focus **Choose video**.

- Default the filename to the source stem and show a fixed format suffix. Normalize explicitly typed GIF/WebP suffixes.
- Release assets include `video-to-gif-webp.html`, `video-to-gif-webp.self-extract.html`, both manifests, LICENSE, third-party notices, and a ZIP of the pinned upstream profile license texts and source links.

## 4. Data and privacy

- Source video remains on the user's device.
- FFmpeg WASM runs in a Blob Worker.
- Runtime CSP blocks network connections with `connect-src 'none'`.
- Build time may download the pinned FFmpeg WASM Builder v1.10.1 release assets and checksum file.
- No analytics, telemetry, login, cloud storage, or server conversion.

## 5. UX and accessibility

- Mobile-first from 320px upward.
- Main controls fit at 360px without horizontal scrolling.
- Video, settings, create, and save are reachable from the reusable smartphone bottom bar.
- Visible focus states and localized accessible names for the video preview, trim controls, mobile actions and dialog controls. Respect reduced motion when scrolling back to settings.
- Status/progress uses an `aria-live` region.
- If the browser cannot preview a codec, explain that conversion may still work and allow numeric trim input.
- Warn rather than silently blocking long/high-resolution/high-FPS conversions.

## 6. Performance and memory

- Default output: WebP, 480px, 15fps, Standard.
- Initial selected range: first 5 seconds when duration is known.
- Keep both cores compressed in the HTML; inflate only the currently selected format during conversion.
- Dispose the runner after each job. Cancel uses the runner AbortSignal; retain the previous successful result until a replacement passes structural and browser image-load checks. Capture all encoder arguments and output settings at creation. Reject cropping when source dimensions are unknown. Show actual encoded duration (or still image), separately from requested range. Thumbnail waits are bounded and cancelled on source replacement or conversion; pause the preview during conversion. Cancel or time out initialization and dispose any late runner. Reconcile late metadata after the job.
- Revoke obsolete Blob URLs.
- Output is currently returned through MEMFS, so very large animations can exceed browser/device memory.

## 7. Browser target

Current stable Chromium, Firefox, and Safari on desktop and mobile. Direct `file://` opening is required. The app requires WebAssembly, Blob Worker support, and `DecompressionStream('gzip')` for the compact embedded cores.

## 8. Acceptance criteria

- `build-standalone.bat` downloads/verifies v1.10.1 assets and generates the two standalone HTML variants.
- `scripts/verify-standalone.ps1` passes.
- No unresolved app/FFmpeg build placeholders remain.
- No runtime external script, stylesheet, frame, module import, or CSS asset URL remains.
- Runtime CSP contains `connect-src 'none'`.
- GIF conversion uses `BrowserFFmpeg.videoToGifArgs()`.
- WebP conversion uses `BrowserFFmpeg.videoToWebpArgs()`.
- Input is mounted through WORKERFS.
- Changing between GIF and WebP changes the advanced settings and output extension.
- A generated result can be previewed and downloaded.
- GIF output preserves the final frame duration at the requested FPS, quantized to centiseconds. Verify 10/15/30 FPS, a trimmed range, single-frame output, and loop ON/OFF; WebP timing must remain unchanged.
- The canonical check executes real WASM from both emitted HTML variants using synthetic fixtures and the app argument builder; this Node/MEMFS check supplements browser/WORKERFS validation.
- Japanese and English copy fit on a 360px-wide screen.
- Switching languages during core loading or encoding immediately updates the trim duration unit and visible notifications without changing the selected range or conversion. The unit stays correct after completion.
- Dismissing the removal dialog with Cancel, Close, Escape or the backdrop preserves the video and result. Confirming clears both and disables Save. Invalid input never replaces the current source.
- Full-video selection is idempotent, preserves format/quality/crop/loop preferences, and updates availability on source replacement/removal, metadata arrival, and duration changes without resetting a manual selection. Unknown-duration sources still allow manual trim input.
- Nudge, Use current, sliders, numeric edits and late metadata cannot change a processing job’s selected range; GIF and WebP arguments and signature agree with the captured requested range; result duration is read from the encoded file.
- Whole-video jobs retain the existing heavy-job confirmation; cancelling a confirmation does not start the encoder; cancelling an active job stops it and preserves an existing result.
- The canonical repository check runs the synthetic Node trim, Help copy and mobile layout regressions and builds both variants. Default builds also synchronize `video-to-gif-webp.html`. Custom `-OutputPath` builds leave it unchanged.

## 9. Non-goals

- Video editing beyond selecting one continuous range.
- Audio preservation; GIF/WebP outputs are visual animations only.
- Batch conversion.
- Side-by-side GIF/WebP generation in one click.
- Automatic target-file-size optimization.
- Server fallback.

## UI organization

- Keep format and quality as the primary visible choices, using compact native radio groups rather than individual cards.
- Place format guidance, file-size tradeoffs and memory notes in Help instead of permanent tip cards.
- Present width, FPS, crop, and looping as compact setting rows instead of large button grids.
- Show custom width/FPS inputs only when Custom is selected, with a compact visible allowed-range hint.
- On mobile, keep the trim timeline immediately after the video preview; place source metadata below the trim controls.
- Fine tuning uses one shared step selector (1 output frame or 0.1 second) and simple minus/plus controls for Start and End.
- Keep the output filename next to the Create action rather than in the main settings cluster.
- Use progressive disclosure for codec-specific advanced settings.

## Dialog viewport behavior

Help and confirmation dialogs remain within the current viewport at narrow widths and browser zoom. Their content scrolls without moving the header or background page. Close, Esc and backdrop dismissal preserve native modal focus restoration; normal page scrolling resumes after dismissal.

## Shared phone layout

Hide only the informational page footer at 820px and below. Preserve functional controls, the About version, privacy distinctions, and all other responsive boundaries. The equivalent English local-processing badge reads `Fully local processing`. Existing populated app/builder footer versions appear as quiet final Help content, preserving their IDs and update logic; the runtime-network footer explanation stays in place.

## UI symbol consistency (v1.0.4)

- Replace the local-processing status dot with a decorative shield, preserving Japanese/English text and the existing phone visibility rule.

- Keep the language switch and Help fully visible at 320px, 360px and 390px. The app title may truncate. Read the current version in About this app at every width.

## Offline application information

- Keep the app title, language switch and Help in the header. Use the desktop footer for the version, the app license and the configured GitHub link. At 820 CSS pixels or less hide the informational footer, preserving controls and operational notices.
- Finish Help with a collapsed **アプリ情報 / About this app** section. Show the same release version, a UTC build timestamp and the original license. Keep the source address readable offline. A repository link opens only at the user's request.
- Copy only the public app name, version, build time, variant and source revision when available. If clipboard access fails, offer the same text for manual copying. Never read the clipboard or include file paths or user input in this operation.
- Test both languages with a keyboard, a narrow viewport and a clean offline browser. Verify the last line of the license is reachable, Escape closes Help and keyboard focus returns to the trigger.
- Keep `src/app-info.json` aligned with `LICENSE`, the repository configuration and the actual distributed components. The builder reads these files locally through `scripts/expand-app-info.ps1`. Review the original attribution, license, notice, applicable source and distribution terms before changing a component or its recorded digest. Bundled text hashes use UTF-8 without BOM, trimmed and with LF line endings.

## v1.0.6 — Interaction requirements

Move the playhead handle clear of both trim handles. Add Home and End seeking and a keyboard-accessible video picker.

## v1.0.7 — Interaction requirements

The app name stays available as the main heading while you work.
