# Video to GIF / WebP

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-video-to-gif-webp/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-video-to-gif-webp/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-video-to-gif-webp/)

[English README](README.md)

動画の好きな範囲を、ファイルを外部へアップロードせずブラウザ内だけでアニメーションGIFまたはWebPに変換できる単一HTMLアプリです。

## 🚀 デモ

### [GitHub PagesでVideo to GIF / WebPを開く](https://ttomohisa.github.io/htmlapps-video-to-gif-webp/)

GitHub Pagesから最初のHTMLを読み込んだ後、範囲指定・動画デコード・クロップ・リサイズ・FPS変換・GIF/WebP生成・プレビュー・保存は端末内で処理されます。選択した動画がアプリからサーバーへアップロードされることはありません。

## スクリーンショット

### UI

![Big Buck Bunnyの選択範囲と変換後のWebPプレビューを表示したv1.0.5の日本語画面](assets/screenshot.png)

v1.0.5で **Big Buck Bunny** の18秒から23秒までを選び、480 × 270ピクセル・15 fpsのアニメーションWebPに変換した画面です。

**Big Buck Bunny 帰属表示:** © 2008 Blender Foundation / www.bigbuckbunny.org — [Creative Commons Attribution 3.0 Unported (CC BY 3.0)](https://creativecommons.org/licenses/by/3.0/) で提供されています。

詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。

## 主な機能

- 動画の好きな範囲をAnimated GIF / Animated WebPへ変換
- サムネイル付きタイムラインで開始位置・終了位置・現在位置を操作
- **選択範囲を再生**して、変換される部分だけを事前確認
- **動画全体を選択**で、出力設定を変えずに既知の動画全範囲を選択
- 開始・終了位置を**0.1秒**または**出力1フレーム分**ずつ微調整
- 動画プレビューをクリック / タップして再生・一時停止。シーク操作はタイムラインへ集約
- 1:1 / 4:3 / 16:9 / 9:16でクロップし、プレビュー上の枠をドラッグして位置調整
- 無限ループON / 1回再生で停止を切り替え
- 横幅 320 / 480 / 720px / 元サイズ
- 横幅を16〜4096pxの整数で自由入力
- 10 / 15 / 20 / 30 FPS
- FPSを1〜60の整数で自由入力
- 軽量 / 標準 / 高品質プリセット
- GIF詳細設定：色数・Dither
- WebP詳細設定：画質・圧縮レベル・ロスレスWebP（可逆圧縮）
- 元動画の名前を出力ファイル名の初期値にし、名前と固定の `.gif` / `.webp` 拡張子を分けて表示
- 変換のキャンセル。同じ動画の再変換に失敗した場合や中止した場合は前回の結果を保持
- 生成結果のプレビュー・ファイルサイズ表示・保存・対応端末で共有
- 1つのHTML内で日本語 / Englishを切り替え
- スマートフォン優先のレスポンシブUIと固定アクションバー
- SVG faviconをHTML内に埋め込み
- 実行時のCDN・外部JavaScript依存なし
- GIF / WebP用の小型FFmpeg WASMをgzip圧縮して内包し、選択した形式だけを展開して使用

## すぐに使う

### Webで使う

[デモを開く](https://ttomohisa.github.io/htmlapps-video-to-gif-webp/)だけで利用できます。インストールやアカウント登録は不要です。

### 単一HTMLをダウンロードして使う

[GitHub Releases](https://github.com/ttomohisa/htmlapps-video-to-gif-webp/releases) から `video-to-gif-webp.html` または `video-to-gif-webp.self-extract.html` を取得し、対応ブラウザで開きます。mainのビルド成功後、新しいバージョンのタグとReleaseを自動作成します。依存関係のマニフェストと第三者ライセンスも同梱します。

### 単一HTMLをビルドして使う

1. このリポジトリをダウンロードまたはクローンします。
2. Windowsで `build-standalone.bat` をダブルクリックします。
3. 初回だけ、`ffmpeg.config.json` で固定されたFFmpeg WASM Builder Releaseを取得し、ハッシュを検証します。
4. 生成された `dist/index.html` を開きます。
5. 以降はその単一HTMLを任意の場所へコピーし、`file://` から直接利用できます。

同時に `dist/index.self-extract.html` も生成されます。こちらはアプリ本体HTMLをgzip圧縮して内包し、起動時に展開する自己解凍版です。

Python、Node.js、ローカルWebサーバーは不要です。Windows標準のPowerShellと `tar.exe` を使用します。

## 使い方

1. 動画を選択またはドロップします。スマートフォンの写真アプリに動画が表示されない場合は **ファイルから選択** をお試しください。
2. タイムラインで開始位置と終了位置を決めるか、**動画全体を選択**で全範囲を選び、先頭で一時停止します。
3. 白い再生位置をドラッグしてシークし、動画プレビューはクリック / タップで再生・一時停止します。
4. **選択範囲を再生**して、アニメーションになる部分だけを確認します。
5. 必要に応じて、開始・終了を1フレームまたは0.1秒ずつ微調整します。
6. GIF / WebP、品質、横幅、FPS、クロップ、ループを設定します。
7. 出力ファイル名を入力して **作成** を押します。
8. 完成したアニメーションを確認し、保存または共有します。

**解除** を押すと確認画面が開きます。変換結果があるときは、別の動画に切り替える前にも確認します。結果を残したい場合は **キャンセル** を選び、保存してから操作してください。解除後は **動画を選択** にフォーカスが戻ります。端末の元動画は削除されません。

初期選択は先頭5秒（5秒未満なら全体）のままです。**動画全体を選択**は長さが分かる場合だけ使えます。FFmpeg coreの読み込み中と変換中は範囲変更を無効にし、成功・失敗のどちらでも操作を戻します。長い動画全体の変換でも、従来の重い処理の確認を表示します。

ブラウザが元動画のcodecをプレビューできなくても、FFmpeg WASMでは変換できる場合があります。その場合は開始・終了時刻を直接入力して変換を試してください。

## GIFとWebPの違い

| | GIF | WebP |
| --- | --- | --- |
| 色 | 最大256色 | フルカラー |
| 互換性 | 非常に広い | Animated WebP対応先ではおすすめ |
| 容量 | 同程度の見た目では大きくなりやすい | 小さくしやすい |
| 詳細設定 | 色数・ディザ | 画質・圧縮レベル・ロスレスWebP |
| ループ | 無限 / 1回再生 | 無限 / 1回再生 |

初期設定は **WebP / 横幅480px / 15fps / 標準品質** です。互換性を優先する場合はGIF、色や容量を重視できる環境ではWebPがおすすめです。

## GitHub Pagesで公開する

このリポジトリには、完全内包版をビルドしてGitHub Pagesへ自動公開するワークフローが含まれています。

1. リポジトリ名を `htmlapps-video-to-gif-webp` としてGitHubへプッシュします。
2. **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
3. `main` ブランチへプッシュするか、Actions画面から **Deploy standalone app to GitHub Pages** を手動実行します。
4. ビルド成功後、`https://ttomohisa.github.io/htmlapps-video-to-gif-webp/` で公開されます。

`main` へのプッシュ時には、固定したFFmpeg WASM資産から単一HTMLを再生成し、リポジトリ検証を通してから `dist` を公開します。GitHub Pagesをまだ有効化していない場合は、`configure-pages` で失敗させず、ビルド後に初回設定手順を表示する構成です。

## 開発とビルド

```text
.
├─ src/index.template.html          # アプリ本体のテンプレート
├─ app.config.json                  # アプリ名・バージョンなど
├─ ffmpeg.config.json               # FFmpeg WASM Builderの固定Release / profile
├─ build-standalone.bat             # Windows用ビルド入口
├─ build-standalone-local.bat       # ローカルBuilder distを使うビルド
├─ build-standalone.ps1             # 単一HTML生成処理
├─ components/                      # 確認ダイアログ・スマホ下部バーなど
├─ scripts/                         # 検証・自己解凍版生成スクリプト
├─ dist/
│  ├─ index.html                    # 生成される単一HTML
│  └─ index.self-extract.html       # 生成される自己解凍版
└─ .github/workflows/
   ├─ build-standalone.yml          # Pull Request時のビルド検証
   └─ deploy-pages.yml              # mainからPagesへ自動公開
```

### FFmpeg WASM profile

このアプリは [htmlapps-ffmpeg-wasm-builder](https://github.com/ttomohisa/htmlapps-ffmpeg-wasm-builder) のv1.10.1を `ffmpeg.config.json` で固定し、次の用途専用profileを内包します。

- `video-to-gif`
- `video-to-webp`

通常ビルドでは、固定Releaseのprofile ZIPと `SHA256SUMS.txt` を取得し、SHA-256を検証してからgzip済みの `ffmpeg.js` / `ffmpeg.wasm` をHTMLへ埋め込みます。アプリを使うブラウザが、実行時にGitHubからFFmpegをダウンロードすることはありません。

入力動画はWORKERFSへ `File` / `Blob` のままマウントするため、変換開始前に元動画全体をMEMFSへコピーしません。一方、生成結果は現在MEMFS経由で返すため、非常に大きな出力はブラウザ・端末の利用可能メモリに依存します。

v1.0.2ではGIFの最終フレームに記録される表示時間を修正しました。GIFの時間は1/100秒単位のため、指定FPSによる丸めや再生アプリごとの違いは残ります。リポジトリ検証は、両HTML形式に内包された実WASMで合成動画を変換し、ループON/OFFとWebPの時間を確認します。詳しくは[検証内容と出所](docs/RUNTIME_TIMING.md)をご覧ください。

GitHub Releaseではなく、ローカルでビルドしたFFmpeg WASM Builderを使って開発する場合：

```bat
build-standalone-local.bat ..\htmlapps-ffmpeg-wasm-builder-main\dist
```

### キャッシュを破棄して再取得する

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-standalone.ps1 -ForceDownload
```

### リポジトリ検証

```powershell
.\scripts\check-repository.ps1
```

リポジトリ検証には、追加パッケージ不要の合成テスト用にNode.js 22以上が必要です。単体のビルダーは引き続きPowerShellと `tar.exe` だけで使えます。リポジトリ検証にはNode.js上での実WASM変換も含まれます。PRのブラウザCIではChromium上のローカルHTMLで変換、保存、キャンセル、通信を検証します。スマートフォン実機や他のブラウザ、タッチ操作の確認は別途必要です。

通常ビルドはカタログ用の追跡対象 `video-to-gif-webp.html` も更新します。`-OutputPath` を明示したビルドは指定先だけに出力し、カタログ用ファイルを変更しません。

ビルド・検証処理では、主に次を確認します。

- 必須ファイルと共通コンポーネントの存在
- FFmpeg WASM Builderの固定バージョンと必要profile
- Builder Release ZIPのSHA-256
- 未置換のビルド用プレースホルダーが残っていないこと
- 実行時の外部script / stylesheet / module参照が残っていないこと
- CSPに `connect-src 'none'` が含まれること
- 一般JavaScriptの `unsafe-eval` を許可せず、WebAssemblyだけを `wasm-unsafe-eval` で実行できること
- GIF / WebP用runner APIが含まれること
- 元動画がWORKERFS経由で渡されること
- 動画プレビューにブラウザ標準のシークUIが出ないこと
- 通常版と自己解凍版の両方が生成・検証できること
- 合成DOM/runnerでの全範囲選択、変換中の言語切り替えと範囲固定、動画の解除と差し替え、キャンセル、エラー復帰
- ソースと生成済みHTMLのヘルプ文言、スマートフォンのレイアウト規則
- カタログ・通常版・解凍内容の一致と埋め込みアセットのハッシュ

## プライバシーと通信防止

生成された単一HTMLは、選択した動画をブラウザセッション外へ送信しない構成です。

- 動画デコードとアニメーション生成はFFmpeg WebAssemblyで端末内処理
- Runtime CSPに `connect-src 'none'` を指定
- FFmpeg資産はビルド時だけ取得し、生成HTMLへ埋め込み
- 変換時には選択したGIFまたはWebP coreだけを展開・起動
- Analytics、Telemetry、ログイン、Cloud storage、Server conversionなし

GitHub Pages版ではページを開くためのHTML配信は発生しますが、選択した動画の内容はアプリから外部へ送信されません。完全にネットワークを切って使う場合は、生成済みの `dist/index.html` をローカルで開いてください。

## 変換結果とキャンセル

変換は中止できます。同じ動画の再変換に失敗した場合や中止した場合は、前回の結果が残ります。結果の再生時間は生成したファイルから取得します。切り抜きには動画のサイズが必要です。出力ファイル名の初期値は元動画の名前（拡張子なし）で、出力形式の拡張子は入力欄の右に表示します。

## 制限事項

- 1回の変換で扱えるのは1つの連続した範囲です。汎用的な動画編集アプリではありません。
- Animated GIF / WebPには元動画の音声は引き継がれません。
- GIFは256色までです。
- 長時間・高解像度・高FPS・ロスレスWebP・多色GIFは、処理時間とメモリ使用量が大きくなります。
- ブラウザでプレビューできないcodecでもFFmpegでは変換できる場合があります。
- 出力は保存前にブラウザメモリ上へ作るため、メモリの少ない端末では非常に大きなアニメーションを生成できない場合があります。
- 小型WASMの展開には、WebAssembly・Blob Worker・`DecompressionStream('gzip')` に対応した比較的新しいブラウザが必要です。

4Kなどの大きな動画では、まず**短い範囲・横幅480px・15fps**程度から試し、必要に応じて品質を上げるのがおすすめです。

## 使用ライブラリ

| コンポーネント | 固定方法 | ライセンス | 用途 |
| --- | --- | --- | --- |
| FFmpeg 9 compact WASM (`video-to-gif`) | `ffmpeg.config.json` のFFmpeg WASM Builder Release | LGPL-2.1-or-later | デコード、範囲切り出し、クロップ、リサイズ、パレット生成、GIF生成 |
| FFmpeg 9 compact WASM (`video-to-webp`) | `ffmpeg.config.json` のFFmpeg WASM Builder Release | LGPL-2.1-or-later | デコード、範囲切り出し、クロップ、リサイズ、Animated WebP生成 |
| libwebp | WebP用Builder profileにのみ含有 | upstream license | Animated WebP encoder |

詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) と、固定しているFFmpeg WASM Builder Releaseのライセンス・BUILDINFOを確認してください。

## コントリビューション

バグ報告や機能提案はIssueからお願いします。開発への参加方法は [CONTRIBUTING.md](CONTRIBUTING.md) を確認してください。

## ライセンス

Copyright © 2026 ttomohisa

このリポジトリのアプリ本体ソースは [MIT License](LICENSE) で公開されています。

生成された単一HTMLにはFFmpeg / libwebp由来のバイナリも、それぞれのライセンスに従って内包されます。リポジトリのMIT Licenseで第三者バイナリを再ライセンスするものではありません。詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を確認してください。

## バージョンとライセンス

ヘルプの「アプリ情報」で、このファイルの版、生成日時（UTC）、本体のライセンス全文とソースコードの入手先を確認できます。画面幅が820px以下のときも同じ場所から開けます。「バージョン情報をコピー」に含まれるのは公開ビルド情報だけです。入力内容やファイル名は含みません。同梱ソフトウェア・素材の利用条件は、各項目の原文と帰属表示をご確認ください。

## v1.0.6

現在位置のつまみを出力範囲の開始・終了と別の段に移しました。位置が重なっても出力範囲を変えずにドラッグできます。Home・Endで両端に移動でき、動画選択にもキーボードを使えます。

## v1.0.7

操作中も、アプリ名をページの主見出しとして見出し一覧から探せます。
