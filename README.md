# LogiX

## India network map attribution

The India outline in `src/data/indiaMap.js` is a simplified derivative of DataMeet's `Country/india-soi.geojson`, which identifies its boundary source as the Survey of India and includes disputed territories. Source: [DataMeet maps via the GitHub Contents API](https://api.github.com/repos/datameet/maps/contents/Country) and [the boundary file](https://github.com/datameet/maps/blob/master/Country/india-soi.geojson). The DataMeet Country README lists CC BY-SA 2.5 / ODbL for this data; see its [licence and source notes](https://github.com/datameet/maps/blob/master/Country/README.md).

Regenerate the static SVG path and hub coordinates with `node scripts/build-india-map.mjs`. The script downloads the pinned source revision and runs without additional runtime dependencies.
