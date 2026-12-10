// Shared type definitions used across multiple files

export type Action<T = unknown> = {
  type: string;
  payload?: T;
};

export type LngLat = {
  lng: number;
  lat: number;
};

/** A marker, polygon or line in the shape the map and data group save endpoints accept. */
export type SavedObjectData = {
  name: string;
  description: string;
  vertices?: GeoJSON.Position[] | GeoJSON.Position[][];
  center: GeoJSON.Position;
  length?: number;
  area?: number;
};

export type ProprietorResult = {
  id: string | number;
  proprietorName: string;
};
