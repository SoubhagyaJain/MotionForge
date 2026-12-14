import { latLngToCell, gridDisk, cellToBoundary, cellToLatLng, gridDistance } from 'h3-js';
import { writeFileSync } from 'node:fs';
// A real H3 neighborhood, recentered on an invented street plan.
const origin = latLngToCell(37.7749, -122.4194, 10);
const [lat, lng] = cellToLatLng(origin);
function xy([y, x]) {
  return [
    Math.round((x - lng) * 111320 * Math.cos((lat * Math.PI) / 180) * 100) / 100,
    Math.round((lat - y) * 110940 * 100) / 100,
  ];
}
writeFileSync(
  'src/mesh.json',
  JSON.stringify(
    gridDisk(origin, 4).map((id) => ({
      id,
      verts: cellToBoundary(id).map(xy),
      d: gridDistance(id, origin),
    })),
  ),
);
