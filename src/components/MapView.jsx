// src/components/MapView.jsx
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { directionLabel, formatTs } from "../utils/routes";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl:       require("leaflet/dist/images/marker-icon.png"),
  shadowUrl:     require("leaflet/dist/images/marker-shadow.png"),
});

function dotIcon(color, isFirst) {
  const size = isFirst ? 14 : 10;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 1}"
        fill="${color}" fill-opacity="${isFirst ? 1 : 0.6}"
        stroke="#111520" stroke-width="1.5"/>
    </svg>`;
  return L.divIcon({
    html:       svg,
    className:  "",
    iconSize:   [size, size],
    iconAnchor: [size/2, size/2],
  });
}

export default function MapView({ routes, selected, onSelect }) {
  const containerRef = useRef(null);
  const mapRef       = useRef(null);
  const layersRef    = useRef([]);

  useEffect(() => {
    if (mapRef.current) return;
    mapRef.current = L.map(containerRef.current, {
      center:    [-12.1219, -77.0297],
      zoom:      12,
      zoomControl: false,
    });
    L.control.zoom({ position: "bottomright" }).addTo(mapRef.current);
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
      }
    ).addTo(mapRef.current);
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    layersRef.current.forEach((l) => l.remove());
    layersRef.current = [];

    const bounds = [];

    routes.forEach((route) => {
      const { color, puntos, id } = route;
      const isSelected = selected === id || selected === null;
      const opacity = isSelected ? 1 : 0.25;

      if (puntos.length >= 2) {
        const latlngs = puntos.map((p) => [p.latitud, p.longitud]);
        const line = L.polyline(latlngs, {
          color,
          weight:    isSelected ? 3 : 2,
          opacity,
          dashArray: selected === id ? null : "4 4",
        }).addTo(map);

        line.on("click", () => onSelect(selected === id ? null : id));
        layersRef.current.push(line);
        latlngs.forEach((ll) => bounds.push(ll));
      }

      puntos.forEach((p, i) => {
        const isFirst = i === 0;
        const isLast  = i === puntos.length - 1;
        const next    = puntos[i + 1];
        const dir     = next ? directionLabel(p, next) : null;

        const marker = L.marker([p.latitud, p.longitud], {
          opacity,
        }).addTo(map);

        marker.bindPopup(`
          <div style="font-family:'Inter',sans-serif;min-width:180px;">
            <div style="font-weight:600;font-size:0.9rem;color:#1e293b;margin-bottom:6px;">
              ${p.placa}
            </div>
            <div style="font-size:0.75rem;color:#475569;line-height:1.6;">
              <div>${p.ubicacion}</div>
              <div>${formatTs(p.timestamp)}</div>
              <div>Confianza: ${(p.confianza * 100).toFixed(1)}%</div>
              <div style="margin-top:4px;">
                ${p.latitud.toFixed(5)}, ${p.longitud.toFixed(5)}
              </div>
              ${dir ? `<div style="font-weight:600;color:${color};margin-top:4px;">Dirección: ${dir}</div>` : ""}
            </div>
          </div>
        `, { className: "plate-popup" });

        marker.on("click", () => onSelect(id));
        layersRef.current.push(marker);
        bounds.push([p.latitud, p.longitud]);
      });
    });

    if (selected) {
      const r = routes.find((r) => r.id === selected);
      if (r?.puntos?.length) {
        const b = r.puntos.map((p) => [p.latitud, p.longitud]);
        map.fitBounds(b, { padding: [60, 60], maxZoom: 15 });
      }
    } else if (bounds.length > 0 && routes.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
  }, [routes, selected, onSelect]);

  return (
    <div
      ref={containerRef}
      style={{ flex: 1, height: "100vh" }}
    />
  );
}
