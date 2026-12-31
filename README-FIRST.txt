Video to GIF / WebP
===================

1. Run build-standalone.bat on Windows.
2. The build downloads the GIF/WebP profile ZIPs pinned in ffmpeg.config.json and caches them under .cache/.
3. The release SHA256SUMS.txt is used to verify both ZIP archives.
4. Open dist\index.html directly and test with a short MP4 first.
5. Also test dist\index.self-extract.html before release.

Runtime conversion is fully local. GitHub is accessed only while building/updating the app, never while a user converts a video.

To test against a local Builder checkout:
  1. Build video-to-gif and video-to-webp in the Builder repo.
  2. Run: build-standalone-local.bat C:\path\to\htmlapps-ffmpeg-wasm-builder\dist
