"use client";

import { useMemo } from "react";
import { AtlasMap, type MapMarker, type MapViewProps } from "./AtlasMap";
import { projectMumbai } from "./mumbai";

export type { MapMarker, MapViewProps };

const geographic = process.env.NEXT_PUBLIC_MAP_PROVIDER !== "demo";

/** Places exact coordinates first and uses a labelled locality estimate for older records. */
export function MapView({ areas, markers, ...props }: MapViewProps) {
  const mappedAreas = useMemo(() => {
    if (!geographic) return areas;
    return areas?.flatMap((area) => {
      const point = projectMumbai(area.geo);
      return point ? [{ ...area, geo: { ...area.geo, ...point, r: area.geo.r * 0.45 } }] : [];
    });
  }, [areas]);

  const mappedMarkers = useMemo(() => {
    if (!geographic) return markers;
    const localities = new Map(areas?.map((area) => [area.slug, area.geo]));

    return markers.flatMap((marker) => {
      const exact = projectMumbai(marker);
      if (exact) return [{ ...marker, ...exact }];

      const locality = marker.neighborhood ? localities.get(marker.neighborhood) : undefined;
      if (!locality) return [];
      const centre = projectMumbai(locality);
      if (!centre) return [];

      // Keep sample pins distinct without carrying their fictional layout onto real streets.
      const offset = marker.approximate ? 0.25 : 0;
      return [{
        ...marker,
        x: centre.x + (marker.x - locality.x) * offset,
        y: centre.y + (marker.y - locality.y) * offset,
        approximate: true,
      }];
    });
  }, [areas, markers]);

  return <AtlasMap {...props} areas={mappedAreas} markers={mappedMarkers} geographic={geographic} />;
}
