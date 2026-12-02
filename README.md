# Five Number Summary Builder

Compare two small samples on aligned box plots with selectable quartile rules and marked outliers.

[Open the browser app](https://surfingcoder.com/apps/five-number-summary-builder/)

![Browser capture of the working app](docs/demo.webp)

Enter up to 100 observations per sample, separated by commas, spaces, or newlines. Linear interpolation uses fractional ranks between observations. Median of halves omits the central observation when a sample contains an odd count.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
