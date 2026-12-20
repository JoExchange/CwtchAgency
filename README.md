# Cwtch pages

Landing pages for Cwtch (Caravans With Targeted Campaign Hoardings) that Claude can update without anyone opening the GHL builder. Kept separate from The Exchange's `exchange-pages` repo.

## How it works
Each GHL page has one Custom HTML/JS element containing:

```html
<div data-cwtch-page="PAGE-NAME"></div>
<script src="https://joexchange.github.io/CwtchAgency/loader.js" defer></script>
```

The loader pulls `pages/PAGE-NAME.html` from this repo and shows it inside the GHL page. Edit the file here, and the live page changes within a few minutes (GitHub Pages rebuild plus a one-minute cache).

| Page | Page name | Preview |
|---|---|---|
| Advertisers | `advertisers` | https://joexchange.github.io/CwtchAgency/pages/advertisers.html |
| Van owners and grey nomads | `van-owners` | https://joexchange.github.io/CwtchAgency/pages/van-owners.html |

## Files
- `loader.js`: the script GHL loads. Don't rename it.
- `pages/`: one complete HTML file per page, with its own styles. The loader puts each page in a shadow root, so its styles can't clash with GHL's.
- `assets/`: images used by the pages.

## Rules
- Nothing goes live without Jo's OK.
- Only finished page content goes here. The van owner agreement, outreach lists, contact details and unpublished pricing stay in Google Drive.
- Set each GHL page's title and meta description in the GHL page settings, because search engines read loaded-in content less reliably.
- The forms are demo forms until they're swapped for GHL form embeds.
