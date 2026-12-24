This fork follows upstream [Jellyfin Web](https://github.com/jellyfin/jellyfin-web) with accepted patches in order: [0001](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0001-ask-to-skip-all-segments.patch), [0002](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0002-keep-safari-video-playback-background-black.patch), [0003](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0003-honor-configured-library-default-screens.patch), [0004](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0004-keep-back-button-visible-during-up-next.patch). `patch-queue` owns patches and workflows; generated `main` contains upstream source plus complete accepted queue. Edge builds follow upstream default branch; release builds follow upstream releases.

# Patched Jellyfin Web

Applied patches, oldest first:

1. [0001 Make all media segment skip prompts discoverable by default](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0001-ask-to-skip-all-segments.patch)
2. [0002 Keep Safari video playback background black](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0002-keep-safari-video-playback-background-black.patch)
3. [0003 Honor configured library default screens](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0003-honor-configured-library-default-screens.patch)
4. [0004 Keep back button visible during up next](https://github.com/felixfoertsch/jellyfin-web/blob/patch-queue/.downstream/patches/0004-keep-back-button-visible-during-up-next.patch)

---

<h1 align="center">Jellyfin Web</h1>
<h3 align="center">Part of the <a href="https://jellyfin.org">Jellyfin Project</a></h3>

---

<p align="center">
<img alt="Logo Banner" src="https://raw.githubusercontent.com/jellyfin/jellyfin-ux/master/branding/SVG/banner-logo-solid.svg?sanitize=true"/>
<br/>
<br/>
<a href="https://github.com/jellyfin/jellyfin-web">
<img alt="GPL 2.0 License" src="https://img.shields.io/github/license/jellyfin/jellyfin-web.svg"/>
</a>
<a href="https://github.com/jellyfin/jellyfin-web/releases">
<img alt="Current Release" src="https://img.shields.io/github/release/jellyfin/jellyfin-web.svg"/>
</a>
<a href="https://translate.jellyfin.org/projects/jellyfin/jellyfin-web/?utm_source=widget">
<img src="https://translate.jellyfin.org/widgets/jellyfin/-/jellyfin-web/svg-badge.svg" alt="Translation Status"/>
</a>
<br/>
<a href="https://opencollective.com/jellyfin">
<img alt="Donate" src="https://img.shields.io/opencollective/all/jellyfin.svg?label=backers"/>
</a>
<a href="https://features.jellyfin.org">
<img alt="Feature Requests" src="https://img.shields.io/badge/fider-vote%20on%20features-success.svg"/>
</a>
<a href="https://matrix.to/#/+jellyfin:matrix.org">
<img alt="Chat on Matrix" src="https://img.shields.io/matrix/jellyfin:matrix.org.svg?logo=matrix"/>
</a>
<a href="https://www.reddit.com/r/jellyfin">
<img alt="Join our Subreddit" src="https://img.shields.io/badge/reddit-r%2Fjellyfin-%23FF5700.svg"/>
</a>
</p>

Jellyfin Web is the frontend used for most of the clients available for end users, such as desktop browsers, Android, and iOS. We welcome all contributions and pull requests! If you have a larger feature in mind please open an issue so we can discuss the implementation before you start. Translations can be improved very easily from our <a href="https://translate.jellyfin.org/projects/jellyfin/jellyfin-web">Weblate</a> instance. Look through the following graphic to see if your native language could use some work!

<a href="https://translate.jellyfin.org/engage/jellyfin/?utm_source=widget">
<img src="https://translate.jellyfin.org/widgets/jellyfin/-/jellyfin-web/multi-auto.svg" alt="Detailed Translation Status"/>
</a>

## Build Process

### Dependencies

- [Node.js](https://nodejs.org/en/download)
- npm (included in Node.js)

### Getting Started

1. Clone or download this repository.

   ```sh
   git clone https://github.com/jellyfin/jellyfin-web.git
   cd jellyfin-web
   ```

2. Install build dependencies in the project directory.

   ```sh
   npm install
   ```

3. Run the web client with webpack for local development.

   ```sh
   npm start
   ```

4. Build the client with sourcemaps available.

   ```sh
   npm run build:development
   ```

Review the [Contributing Guide](./CONTRIBUTING.md) for more information on our process and tech stack.
