# Changelog

## v1.0.8

- Switch languages during conversion without leaving the duration unit or a visible notification in the previous language.
- Ask before removing a video or replacing one that has a result. Cancelling keeps the result available to save. Removing returns focus to **Choose video**.
- Check video selections from both pickers and drag-and-drop before discarding the current source. Phones can still use **Choose from files** to bypass the gallery.
- Localize preview and control labels and respect reduced motion when returning to settings.
- Run Help copy and mobile layout tests in the repository check. Validate pull requests that change only tests or the app specification.

## v1.0.7

- The app name stays available as the main heading while you work.

## v1.0.6

- Move the playhead handle clear of both trim handles. Add Home and End seeking and a keyboard-accessible video picker.
- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.
- Embed the license texts and notices from the pinned FFmpeg distribution alongside the existing source information.

## v1.0.5
- Add real Chromium conversion, crop, download, cancellation and retry checks for local HTML; package upstream license texts and repair missing release assets only at the original tagged commit.
- Reconcile late metadata after conversion, bound initialization and preview decoding, preserve prior output if preview fails, avoid duplicate filename extensions, and improve crop availability and workload warnings.
- Align Start/End controls and update bilingual documentation and release notices.
- Replace format and quality cards with compact radio controls, align settings and filename fields, and move conversion tips into Help.
- Simplify introductory copy and panel styling, stack the mobile file chooser, explain WebP settings, and separate the output extension from the editable source filename.
- Publish a version tag and GitHub Release with both verified standalone HTML variants after a successful main build.

- Freeze conversion parameters, support cancellation and retain prior output on failure.
- Validate output structure and display encoded duration; correct format/filename state.
- Improve high-load warnings, thumbnail cleanup, trim metadata handling and translated status.
- Improve crop controls and validate empty inputs and advanced quality settings.

## 1.0.4 - 2026-10-27

- Verify the complete current header version at narrow phone widths; reserve space for the version beside truncated app titles.

- Replace the local-processing status dot with a decorative shield, preserving Japanese/English text and the existing phone visibility rule.

- Hide only the informational page footer at the existing 760px phone breakpoint. Preserve functional controls, header version, privacy distinctions, and all other responsive boundaries. The equivalent English local-processing badge reads `Fully local processing`. Existing populated app/builder footer versions appear as quiet final Help content, preserving their IDs and update logic; the runtime-network footer explanation stays in place.

## 1.0.3 - 2026-10-10

- Keep help and confirmation dialogs inside short or zoomed viewports, with scrollable content and reachable close controls.
- Prevent background-page scrolling while a modal is open; restore normal scrolling on dismissal.
- Add source-level layout and dismissal regressions to the canonical repository check.

## 1.0.2 - 2026-10-07

- Pin the verified FFmpeg WASM Builder v1.10.1 GIF/WebP release and assert its archive SHA-256 values in artifact tests.
- Fix the encoded GIF final-frame duration, including single-frame output; keep existing trim, crop, quality and looping behavior. GIF centisecond rounding and viewer-specific timing limits still apply.
- Add actual embedded-WASM regressions for 10/15/30 FPS, trimmed/single-frame GIFs, loop ON/OFF and unchanged WebP duration in both generated HTML forms.
- Verify emitted core hashes against upstream manifests and document the release/source/license provenance.

## 1.0.1 - 2026-10-07

- Standardize the header language action to `EN` / `JA` and add a localized target-language tooltip.
- Set the Japanese privacy badge to `完全ローカル処理`, preserving English privacy copy, localized Help text, and layout.
- Add regressions for repeated language switching and fallback header metadata.

- Added bilingual Use full video / 動画全体を選択 to select the known duration and pause at the beginning, preserving the first-five-seconds default and output settings; availability follows later duration changes without resetting manual trim.
- Locked trim mutations while loading or converting and kept GIF/WebP arguments, result duration, and saved signature on one captured range, including late metadata arrival.
- Added synthetic trim and artifact regressions to repository verification; default builds now synchronize the tracked catalog HTML without affecting custom-output builds.

## 1.0.0 - 2026-08-20

- 横幅 / FPS のスマホ表示を縦型レイアウトへ変更し、自由入力時の崩れを修正。
- 自由入力の許容範囲を入力欄直下へ控えめに表示。
- 微調整UIを「調整幅 + 開始/終了の − / ＋」へ整理し、ボタンの重複を削減。
- 出力設定UIを再構成。横幅 / FPS / クロップをコンパクトな設定行へ統合し、自由入力は選択時のみ表示。
- ループ設定をスイッチ化し、出力ファイル名を「作成」セクションへ移動。
- 選択範囲だけをプレビュー再生できる操作を追加。
- 開始・終了に ±0.1秒 / ±1出力フレームの微調整を追加。
- 1:1 / 4:3 / 16:9 / 9:16 のクロップとプレビュー上の位置調整を追加。
- GIF / WebP の「ループする」設定を追加。OFF時は1回再生で停止する出力に変更。
- プレビュー画面のクリック/タップで再生・一時停止できるように変更。
- FFmpeg WASM Builder v1.5.0 のcrop対応coreへ更新。

- スマホでは動画情報をタイムラインの下へ移し、プレビューと切り出しタイムラインを隣接させて操作しやすくした。
- 横幅 / FPS の自由入力時に、入力欄の横へ許容範囲を小さく表示するようにした。

- Simplified the source preview to a play/pause-only control; seeking stays in the trim timeline.
- Added validated custom width (16–4096px) and FPS (1–60) inputs alongside presets.

- Initial Video to GIF / WebP application implementation.
- Added local video preview and trim controls.
- Added Animated GIF generation with palette/color/dither settings.
- Added Animated WebP generation with quality/compression/lossless settings.
- Added build-time pinning and SHA-256 verification for FFmpeg WASM Builder v1.5.0 release assets.
- Added mobile bottom actions, bilingual help, output preview, filename editing, save, and share support.
