## Map layer sources

Where the data behind each Mapbox overlay came from, and when it was last refreshed. Update this whenever a tileset is re-uploaded (see [how-to-add-a-new-layer.md](how-to-add-a-new-layer.md)).

Source files are backed up on the storage box under `mapbox-layer-sources`.

### Layers in scope for #258

| Layer                                                 | Tileset ID                      | Source layer                         | Last uploaded | Source                                                                                          | URL                                                                                                                                                         | Downloaded | Licence     |
| ----------------------------------------------------- | ------------------------------- | ------------------------------------ | ------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------- |
| Agricultural Land Classification                      | joolzt.alc-2026                 | alc                                  | 2026-12-10    | Natural England                                                                                 | https://naturalengland-defra.opendata.arcgis.com/datasets/5d2477d8d04b41d4bbc9a8742f858f4d                                                                  | 2026-12-10 | OGL v3.0    |
| Soils                                                 | joolzt.9edhyytu                 | NATIONAL_FOREST_ESTATE_SOIL_G-18j2ga | 2018-05-17    | Forestry Commission (National Forest Estate, England, Scotland and Wales)                       |                                                                                                                                                             |            |             |
| Greenbelt                                             | joolzt.greenbelt-2026           | greenbelt                            | 2026-12-09    | planning.data.gov.uk                                                                            | https://www.planning.data.gov.uk/dataset/green-belt                                                                                                         | 2026-12-09 | OGL v3.0    |
| Brownfield                                            | joolzt.4i2tzpgj                 | NCC_Brownfield_Sites                 | 2018-05-30    | Newcastle City Council (Newcastle only)                                                         |                                                                                                                                                             |            |             |
| Wards (and unitary electoral divisions)               | joolzt.wards-2026               | wards                                | 2026-12-02    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Ceremonial counties                                   | joolzt.ceremonial-counties-2026 | ceremonial_counties                  | 2026-12-16    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Westminster constituencies                            | joolzt.westminster-2026         | westminster                          | 2026-12-02    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Districts / boroughs / unitaries                      | joolzt.councils-2026            | councils                             | 2026-12-02    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| London Assembly constituencies                        | joolzt.london-2026              | london                               | 2026-12-03    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Scottish Parliament regions and Senedd constituencies | joolzt.scotland-wales-2026      | scotland_wales                       | 2026-12-03    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Parishes and communities                              | joolzt.parishes-2026            | parishes                             | 2026-12-04    | OS Boundary-Line                                                                                | https://osdatahub.os.uk/downloads/open/BoundaryLine                                                                                                         | 2026-11-11 | OS OpenData |
| Broad Rental Market Areas (England and Wales)         | joolzt.brma-2026                | brma                                 | 2026-12-10    | VOA (England, GML dated 2026-04-01) and Rent Officers Wales (Wales, shapefile dated 2012-05-31) | https://www.gov.uk/government/publications/broad-rental-market-area-boundary-data and https://datashare.ed.ac.uk/items/d799b541-ae13-4f3b-a47e-ca1689ff36a3 | 2026-12-09 | OGL         |

Counties: `joolzt.county-2026` (source layer `county`, Boundary-Line administrative counties, uploaded 2026-12-01) is no longer used. Administrative counties only cover areas that still have a county council, so places that became unitaries (e.g. North Yorkshire, Cumbria) were missing. Ceremonial counties cover all of Great Britain, so the app switched to them.

Soils: `joolzt.soils-2026` (source layer `soils`) is uploaded from [Forestry England Soils](https://data-forestry.opendata.arcgis.com/datasets/ff0829d1f35a417399802319991602bb) (downloaded 2026-12-11, OGL v3.0), with `S1_Group` derived from the soil code. It is not switched on yet, as it covers England only and the current tileset also covers Scotland and Wales.

Brownfield: `joolzt.brownfield-2026` (source layer `brownfield`) was uploaded on 2026-12-11 (OGL v3.0) but is not switched on yet. planning.data.gov.uk has site boundaries in [brownfield-site](https://www.planning.data.gov.uk/dataset/brownfield-site) for only 30 councils, mostly in London, and not Newcastle. The national [brownfield-land](https://www.planning.data.gov.uk/dataset/brownfield-land) register has points only, so the new tileset combines boundaries with points for the remaining councils, drawn as dots. Dots give no sense of a site's size or shape, so we are waiting for planning.data.gov.uk to merge the two datasets, as its brownfield-site page says it plans to. The app changes for the dots version are kept in `brownfield-dots-app.patch` with the source files.

### Other land data layers (not listed in #258)

| Layer                                | Tileset ID             | Source layer                         | Last uploaded |
| ------------------------------------ | ---------------------- | ------------------------------------ | ------------- |
| Historic flood map                   | joolzt.6dd4p92w        | Historic_Flood_Map-5y05ao            | 2018-05-17    |
| Flood risk zones                     | joolzt.flood-risk-zone | flood-risk-zone                      | 2026-04-30    |
| Sites of Special Scientific Interest | joolzt.50odxxr1        | Sites_of_Special_Scientific_I-09kaq4 | 2018-05-17    |
| Special Protection Areas             | joolzt.cpacrvmx        | Special_Protection_Areas_Engl-71pdjg | 2018-05-17    |
| Special Areas of Conservation        | joolzt.c3j1rh4t        | Special_Areas_of_Conservation-bm41zr | 2018-05-17    |

### Unused tilesets

These are in the composite URLs (`src/data/mapSources.ts`, and `MapLandDataLayers.tsx` for the 2019 wards) but no layer references them.

| Tileset ID       | Source layer                         | Last uploaded |
| ---------------- | ------------------------------------ | ------------- |
| kingmob.8cgpa2xi | Wards_May_2019_Boundaries_UK_-d9ukjy | 2019-09-18    |
| kingmob.3mzcsn3y | 144348_St_Helens-1h7v6d              | 2019-10-28    |
| kingmob.13t9w8d9 | 144350_-_Delgarno-26ei0o             | 2019-10-28    |
| kingmob.cwck8dxg | 144351_Golborne-5qhq4t               | 2019-10-28    |
| kingmob.4v2uu2el | 144347_Notting_Dale-13vbt0           | 2019-10-28    |
| kingmob.8jl57qha | 144349_Colville-8zqj2a               | 2019-10-28    |

# Possible future layers

Easy ones, under 300MB, served as WGS84 GeoJSON at https://files.planning.data.gov.uk/dataset/<name>.geojson:

- Ancient woodland (Natural England, 175 MB, 44k polygons). Fits the environment group alongside SSSI and SAC.
- Areas of Outstanding Natural Beauty, now National Landscapes (Natural England, 25 MB, 34 polygons).
- National parks (ONS boundaries, 6 MB, 10 polygons).
- National nature reserves (15 MB) and Local nature reserves (14 MB).
- Ramsar wetland sites (Natural England, 21 MB).
- Heritage coast (Natural England, 2 MB).
- Nutrient neutrality catchments (Natural England, 2 MB, 39 polygons). Directly relevant to rural housing enablers since it blocks housing consent.
- Conservation areas (Historic England, 60 MB, 10.7k polygons, beta).
- Scheduled monuments (34 MB), Historic parks and gardens (12 MB), Registered battlefields, World Heritage Sites with buffer zones, Heritage at risk (11 MB). All Historic England, all polygons.
- Listed buildings (Historic England, 202 MB, 382k points). Points, so a circle layer rather than fill, like the brownfield switch noted in the sources doc.
- Air quality management areas (Defra, 7 MB, 500 polygons).
- Built-up areas (ONS, 68 MB, 7k polygons).
- Local planning authority boundaries (ONS, 54 MB) and Local plan boundaries (48 MB, alpha).

Harder, need Mapbox Tiling Service:

- Tree preservation zones and individual TPO trees (183 MB each but council-sourced and dense, so MTS for zoom control).
- Public transport access nodes (180 MB, 364k points).
- Title boundary is the INSPIRE polygons at 16GB - PBS does these already

Council sourced:

All need notes saying which areas are covered

- Brownfield sites (only 4 councils but worth getting Sara to do comms about that)
- Article 4 direction areas
- Assets of community value
- Design code areas
- Flood storage areas
- Educational establishments

After the switch to MapLibre could use pmtiles with tippecanoe and keep it all in a script to update instead of going to MapBox
