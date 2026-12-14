# Land Cover Change in Tanggamus, Lampung (2019–2024)

Google Earth Engine analysis using **MapBiomas Indonesia Collection 4** (30 m).

## What it does

- Maps land cover for 2019 and 2024
- Highlights forest loss between the two years
- Exports area per class (ha) as CSV

## How to run

1. Sign in to the [GEE Code Editor](https://code.earthengine.google.com/).
2. Paste in `gee/landcover_change.js` and click **Run**.
3. Start the export from the **Tasks** tab.

## Python version (CSV and chart)

```
pip install -r python/requirements.txt
python python/area_report.py YOUR_GEE_PROJECT_ID
```

## Limitations

- The boundary is Tanggamus Regency (FAO GAUL 2015), not KPH Batutegi.
- The Collection 4 legend has no separate coffee class, so this cannot map coffee or agroforestry.
- Results need field checks or an accuracy assessment before being used for decisions.

## Data credit

MapBiomas Indonesia Collection 4, Annual Land Cover, accessed via Google Earth Engine: <https://landy.mapbiomas.id>. See their terms of use.

## Author

Achmad Rafly Gymnastiar, Forestry graduate (GIS and remote sensing), Lampung University.
