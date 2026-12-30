# Casso website

The website for [Casso](https://github.com/relmer/Casso): plain HTML and
CSS, with no build step. `picker.js` turns the machine list into tabs,
and `viewer.js` opens pictures at full size. A picture that is smaller on the
page has its full-size copy in `img/full`. The flat theme pictures on the page
have their scanlines filtered out, since scaled scanlines turn into bands.

To preview it, run `python -m http.server` in this folder and open
http://localhost:8000.

The header and footer are repeated in each page. Change them in all of them.

`download.js` points the download buttons to the installer in the latest GitHub
release. The links in the pages are a fallback for when that fails. After a Casso
release, change the version in those links and in the software details at the top
of `index.html`. Update the screenshots in `img` and the feature text if they are
out of date.

`sitemap.xml` lists the pages for search engines. When you add or change a page,
update its entry.

Each page ends with the Cloudflare Web Analytics script, which counts visits
without cookies. Add it to any new page.

The blog posts are in `blog`, and their pictures are in `img/blog`. To add a post,
copy one of the pages, then link to it from `blog/index.html`.
