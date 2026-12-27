# Micah PreMods♠️

A neon-lit, 3D-inspired home for discovering Android apps. The site reads APK
downloads from GitHub Releases, so uploads stay in GitHub and never require a
secret token in the website.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.
Release listings load from the GitHub Releases API.

## Publish

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the site to
GitHub Pages on pushes to `main`. In the repository settings, enable Pages with
GitHub Actions as the build and deployment source. A private repository may
require a GitHub plan that supports private Pages; make the repository public
if the site should be available to everyone.

## Add APKs

Sign in with an account that has repository write access, open the site's Admin
page, and create a GitHub Release. Attach `.apk` files to the release and
publish it. The public app feed automatically displays APK assets from releases.
The admin page intentionally sends uploads to GitHub rather than asking for a
personal access token in the browser.

## Site links

Edit `config.js` to set the Telegram invite URL and support email. Leave either
blank to show a clear setup prompt rather than a broken or guessed contact link.
