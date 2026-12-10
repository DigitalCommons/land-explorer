## Map layer sources

Where the data behind each Mapbox overlay came from, and when it was last refreshed. Update this whenever a tileset is re-uploaded (see [how-to-add-a-new-layer.md](how-to-add-a-new-layer.md)).

Source files are backed up on the storage box under `mapbox-layer-sources`.

### Layers in scope for #258

| Layer                                                 | Tileset ID                 | Source layer                         | Last uploaded | Source               | URL                                                 | Downloaded | Licence     |
| ----------------------------------------------------- | -------------------------- | ------------------------------------ | ------------- | -------------------- | --------------------------------------------------- | ---------- | ----------- |
| Agricultural Land Classification                      | joolzt.ay7acj73            | Provisional_Agricultural_Land-ab795l | 2018-05-17    | Natural England      |                                                     |            |             |
| Soils                                                 | joolzt.9edhyytu            | NATIONAL_FOREST_ESTATE_SOIL_G-18j2ga | 2018-05-17    | Forestry Commission  |                                                     |            |             |
| Greenbelt                                             | joolzt.greenbelt-2026      | greenbelt                            | 2026-12-09    | planning.data.gov.uk | https://www.planning.data.gov.uk/dataset/green-belt | 2026-12-09 | OGL v3.0    |
| Brownfield                                            | joolzt.4i2tzpgj            | NCC_Brownfield_Sites                 | 2018-05-30    | planning.data.gov.uk |                                                     |            |             |
| Wards (and unitary electoral divisions)               | joolzt.wards-2026          | wards                                | 2026-12-02    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| Counties                                              | joolzt.county-2026         | county                               | 2026-12-01    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| Westminster constituencies                            | joolzt.westminster-2026    | westminster                          | 2026-12-02    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| Districts / boroughs / unitaries                      | joolzt.councils-2026       | councils                             | 2026-12-02    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| London Assembly constituencies                        | joolzt.london-2026         | london                               | 2026-12-03    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| Scottish Parliament regions and Senedd constituencies | joolzt.scotland-wales-2026 | scotland_wales                       | 2026-12-03    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |
| Parishes and communities                              | joolzt.parishes-2026       | parishes                             | 2026-12-04    | OS Boundary-Line     | https://osdatahub.os.uk/downloads/open/BoundaryLine | 2026-11-11 | OS OpenData |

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
