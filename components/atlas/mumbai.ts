import type { Geo } from "@/lib/api/types";

const tilePixels = 256;
// Square Web Mercator viewport centred on Greater Mumbai in the atlas's 1,000-unit plane.
const plane = 1000;
const world = 360 / 0.44 * plane;
const centre = mercator(19.085, 72.865);
const origin = { x: centre.x * world - plane / 2, y: centre.y * world - plane / 2 };

function mercator(lat: number, lng: number) {
  const radians = lat * Math.PI / 180;
  return { x: (lng + 180) / 360, y: (1 - Math.asinh(Math.tan(radians)) / Math.PI) / 2 };
}

export function projectMumbai({ lat, lng }: Pick<Geo, "lat" | "lng">) {
  if (typeof lat !== "number" || typeof lng !== "number" || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (Math.abs(lat) > 85.05112878 || Math.abs(lng) > 180) return null;

  const point = mercator(lat, lng);
  return { x: point.x * world - origin.x, y: point.y * world - origin.y };
}

export function visibleTiles(left: number, top: number, width: number, height: number, scale: number) {
  const zoom = Math.max(1, Math.min(19, Math.round(Math.log2(scale * world / tilePixels))));
  const count = 2 ** zoom;
  const span = world / count;
  const firstX = Math.max(0, Math.floor((left + origin.x) / span));
  const firstY = Math.max(0, Math.floor((top + origin.y) / span));
  const lastX = Math.min(count, Math.ceil((left + width + origin.x) / span));
  const lastY = Math.min(count, Math.ceil((top + height + origin.y) / span));
  const tiles = [];

  for (let y = firstY; y < lastY; y += 1) {
    for (let x = firstX; x < lastX; x += 1) {
      tiles.push({
        path: `${zoom}/${x}/${y}.png`,
        x: (x * span - origin.x - left) * scale,
        y: (y * span - origin.y - top) * scale,
        size: span * scale,
      });
    }
  }

  return tiles;
}
