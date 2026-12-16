import { MapboxGeoJSONFeature } from "mapbox-gl";

export interface AdminBoundaryRow {
  label: string;
  value: string | null | undefined;
  colour: string;
}

export const ADMIN_BOUNDARY_LAYER_GROUP_IDS = [
  "wards-cu4dni",
  "county-4ef4ik",
  "westminster_const_region-8r33ph",
  "district_borough_unitary_regi-bquzqt",
  "devolved-powers",
  "parish",
  "brma",
];

export const hasAdminBoundaryLayer = (landDataLayers: string[]) =>
  landDataLayers.some((id) => ADMIN_BOUNDARY_LAYER_GROUP_IDS.includes(id));

// Invisible fill layers used to detect the boundaries between the administrative regions
export const ADMIN_BOUNDARY_FILL_LAYER_IDS = [
  "wards-cu4dni-fill",
  "county-4ef4ik-fill",
  "westminster_const_region-8r33ph-fill",
  "district_borough_unitary_regi-bquzqt-fill",
  "greater_london_const_region-aplvbp-fill",
  "scotland_and_wales-8wahad-fill",
  "parish_1-bcfcla-fill",
  "brma-fill",
];

export const getAdminBoundaryRows = (
  features: MapboxGeoJSONFeature[],
  landDataLayers: string[],
) => {
  const getName = (prefix: string) =>
    features.find((f) => f.layer?.id.startsWith(prefix))?.properties?.NAME ?? null;

  let ward,
    parish,
    localCouncil,
    county,
    parliamentaryConstituencies,
    devolvedPowers,
    brma;

  for (const layerId of landDataLayers) {
    if (layerId.startsWith("wards-")) ward = getName("wards-");
    else if (layerId.startsWith("parish")) parish = getName("parish_1-");
    else if (layerId.startsWith("district_borough"))
      localCouncil = getName("district_borough");
    else if (layerId.startsWith("county")) county = getName("county");
    else if (layerId.startsWith("westminster"))
      parliamentaryConstituencies = getName("westminster");
    else if (layerId.startsWith("devolved-powers"))
      devolvedPowers =
        getName("scotland_and_wales") ?? getName("greater_london_const_region");
    else if (layerId.startsWith("brma")) brma = getName("brma");
  }

  return [
    { label: "Ward", value: ward, colour: "hsla(245, 100%, 50%)" },
    { label: "Parish", value: parish, colour: "hsl(280,60%,70%)" },
    {
      label: "Local Councils",
      value: localCouncil,
      colour: "hsl(56, 97%, 50%)",
    },
    {
      label: "Parliamentary Constituencies",
      value: parliamentaryConstituencies,
      colour: "hsl(183, 97%, 50%)",
    },
    {
      label: "Devolved Powers",
      value: devolvedPowers,
      colour: "hsl(320,97%,50%)",
    },
    { label: "County", value: county, colour: "hsl(113, 97%, 50%)" },
    {
      label: "Broad Rental Market Area",
      value: brma,
      colour: "hsl(20, 90%, 50%)",
    },
  ].filter((r) => r.value);
};
