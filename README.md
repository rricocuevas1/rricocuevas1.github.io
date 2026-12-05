# rricocuevas1.github.io

Personal website of Ramon Rico, served by GitHub Pages at <https://rricocuevas1.github.io>.

It is a static site with no build step: edit the files and push to `main`.

## Editing

| To change | Edit |
| --- | --- |
| Bio, links, contact | `index.html` |
| Profile photo | replace `images/profile.jpg` |
| CV | replace `files/CV_Ramon_Rico.pdf` (keep the file name) |
| Publications | add an entry to `papers/research.json` or `papers/tutorials.json` |
| Small style tweaks | `css/custom.css` |

A publication entry looks like this:

```json
{
    "title": "Paper title",
    "authors": ["Ramon Rico", "Co Author"],
    "venue": "Venue",
    "topic": "Topic",
    "year": "2027",
    "links": [{ "label": "DOI", "url": "https://doi.org/..." }]
}
```

## Previewing locally

The publications page loads its JSON over HTTP, so open the site through a local server:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Credits

The design is adapted from the [website of Konstantinos Nikoletos](https://github.com/Nikoletos-K/Nikoletos-K.github.io), used under the MIT License (see `LICENSE`). The background animation is [particles.js](https://github.com/VincentGarreau/particles.js) (MIT, see `js/particles.LICENSE.md`).

## Browser caching

GitHub Pages lets browsers keep files for 10 minutes. After changing `css/custom.css` or `js/main.js`, raise the `?v=` number on their links in `index.html` and `pages/publications.html` so visitors get the new version straight away.
