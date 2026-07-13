// src/utils/routes.js
// Agrupa detecciones por ubicacion y construye rutas ordenadas por timestamp

export const PALETTE = [
  "#3b82f6", // azul
  "#f59e0b", // ambar
  "#10b981", // verde
  "#ef4444", // rojo
  "#8b5cf6", // violeta
  "#06b6d4", // cyan
  "#f97316", // naranja
  "#ec4899", // rosa
];

export function buildRoutes(detecciones) {
  const groups = {};

  detecciones.forEach((d) => {
    const key = d.placa || "sin placa";
    if (!groups[key]) groups[key] = [];
    groups[key].push(d);
  });

  // Color estable por placa (no depende del orden de llegada de los datos)
  return Object.entries(groups)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([placa, puntos], idx) => {
      const sorted = [...puntos].sort(
        (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
      );
      return {
        id:      placa,
        color:   PALETTE[idx % PALETTE.length],
        puntos:  sorted,
        primero: sorted[0],
        ultimo:  sorted[sorted.length - 1],
      };
    });
}

export function formatTs(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return d.toLocaleString("es-PE", {
    day:    "2-digit",
    month:  "2-digit",
    year:   "numeric",
    hour:   "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function directionLabel(a, b) {
  if (!a || !b) return null;
  const dLat = b.latitud  - a.latitud;
  const dLon = b.longitud - a.longitud;
  const angle = (Math.atan2(dLon, dLat) * 180) / Math.PI;
  const dirs  = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  const idx   = Math.round(((angle % 360) + 360) / 45) % 8;
  return dirs[idx];
}
