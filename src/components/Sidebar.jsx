// src/components/Sidebar.jsx
import { directionLabel, formatTs } from "../utils/routes";

function Arrow({ dir }) {
  const angles = { N:0, NE:45, E:90, SE:135, S:180, SO:225, O:270, NO:315 };
  const deg = angles[dir] ?? 0;
  return (
    <span
      style={{
        display:       "inline-block",
        transform:     `rotate(${deg}deg)`,
        fontSize:      "1.1rem",
        lineHeight:    1,
        verticalAlign: "middle",
      }}
    >
      ↑
    </span>
  );
}

export default function Sidebar({ routes, selected, onSelect, total }) {
  const active = routes.find((r) => r.id === selected);

  return (
    <aside style={styles.aside}>
      <header style={styles.header}>
        <span style={styles.appName}>Geolocalización</span>
        <span style={styles.counter}>{total} detecciones</span>
      </header>

      <div style={styles.routeList}>
        {routes.length === 0 && (
          <p style={styles.empty}>Sin datos aún. Ejecuta el detector.</p>
        )}
        {routes.map((r) => {
          const dir = directionLabel(r.primero, r.ultimo);
          const isActive = r.id === selected;
          return (
            <button
              key={r.id}
              onClick={() => onSelect(isActive ? null : r.id)}
              style={{
                ...styles.routeBtn,
                borderLeft: `3px solid ${r.color}`,
                background: isActive ? "#1a1f2e" : "transparent",
              }}
            >
              <div style={styles.routeTop}>
                <span style={{ ...styles.dot, background: r.color }} />
                <span style={styles.routeName}>{r.id}</span>
                {dir && (
                  <span style={{ ...styles.badge, color: r.color }}>
                    <Arrow dir={dir} /> {dir}
                  </span>
                )}
              </div>
              <div style={styles.routeMeta}>
                {r.puntos.length} {r.puntos.length === 1 ? "punto" : "puntos"} &middot; desde {formatTs(r.primero?.timestamp).split(",")[0]}
              </div>
            </button>
          );
        })}
      </div>

      {active && (
        <div style={styles.detail}>
          <div style={styles.detailHeader}>
            <span style={{ ...styles.dot, background: active.color }} />
            <span style={styles.detailTitle}>{active.id}</span>
          </div>

          <DirectionTimeline route={active} />

          <div style={styles.plateList}>
            {active.puntos.map((p, i) => (
              <div key={i} style={styles.plateRow}>
                <span style={{ ...styles.plateNum, borderColor: active.color }}>
                  {p.ubicacion}
                </span>
                <span style={styles.plateTime}>{formatTs(p.timestamp)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function DirectionTimeline({ route }) {
  const { puntos, color } = route;
  if (puntos.length < 2) return null;

  return (
    <div style={styles.timeline}>
      {puntos.map((p, i) => {
        const next = puntos[i + 1];
        const dir  = next ? directionLabel(p, next) : null;
        return (
          <div key={i} style={styles.tlItem}>
            <div style={styles.tlDotWrap}>
              <div style={{ ...styles.tlDot, background: color }} />
              {i < puntos.length - 1 && (
                <div style={{ ...styles.tlLine, background: color + "55" }} />
              )}
            </div>
            <div style={styles.tlContent}>
              <span style={styles.tlTime}>{formatTs(p.timestamp)}</span>
              <span style={styles.tlPlate}>{p.ubicacion}</span>
              {dir && (
                <span style={{ ...styles.tlDir, color }}>
                  <Arrow dir={dir} /> {dir}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  aside: {
    width:      "300px",
    minWidth:   "300px",
    height:     "100vh",
    background: "#111520",
    display:    "flex",
    flexDirection: "column",
    borderRight: "1px solid #1e2535",
    overflow:   "hidden",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  header: {
    padding:        "18px 16px 14px",
    borderBottom:   "1px solid #1e2535",
    display:        "flex",
    alignItems:     "baseline",
    justifyContent: "space-between",
  },
  appName: {
    fontSize:    "0.95rem",
    fontWeight:  600,
    color:       "#e2e8f0",
    letterSpacing: "0.02em",
  },
  counter: {
    fontSize:  "0.72rem",
    color:     "#4b5563",
    fontVariantNumeric: "tabular-nums",
  },
  routeList: {
    overflowY: "auto",
    flex:      "0 0 auto",
    maxHeight: "240px",
    padding:   "8px 0",
  },
  empty: {
    color:    "#4b5563",
    fontSize: "0.78rem",
    padding:  "16px",
    margin:   0,
  },
  routeBtn: {
    width:      "100%",
    background: "transparent",
    border:     "none",
    borderLeft: "3px solid transparent",
    padding:    "10px 16px",
    textAlign:  "left",
    cursor:     "pointer",
    transition: "background 0.15s",
  },
  routeTop: {
    display:    "flex",
    alignItems: "center",
    gap:        "8px",
  },
  dot: {
    width:        "8px",
    height:       "8px",
    borderRadius: "50%",
    flexShrink:   0,
  },
  routeName: {
    fontSize:   "0.82rem",
    color:      "#cbd5e1",
    fontWeight: 500,
    flex:       1,
  },
  badge: {
    fontSize:   "0.7rem",
    fontWeight: 600,
    display:    "flex",
    alignItems: "center",
    gap:        "3px",
  },
  routeMeta: {
    fontSize:   "0.68rem",
    color:      "#4b5563",
    marginTop:  "3px",
    paddingLeft: "16px",
  },
  detail: {
    flex:      1,
    overflowY: "auto",
    borderTop: "1px solid #1e2535",
    padding:   "14px 0 0",
  },
  detailHeader: {
    display:    "flex",
    alignItems: "center",
    gap:        "8px",
    padding:    "0 16px 12px",
  },
  detailTitle: {
    fontSize:   "0.82rem",
    color:      "#e2e8f0",
    fontWeight: 600,
  },
  timeline: {
    padding: "0 16px 12px",
  },
  tlItem: {
    display: "flex",
    gap:     "10px",
  },
  tlDotWrap: {
    display:       "flex",
    flexDirection: "column",
    alignItems:    "center",
    width:         "12px",
  },
  tlDot: {
    width:        "8px",
    height:       "8px",
    borderRadius: "50%",
    flexShrink:   0,
    marginTop:    "3px",
  },
  tlLine: {
    width:  "2px",
    flex:   1,
    minHeight: "20px",
  },
  tlContent: {
    paddingBottom: "12px",
    display:       "flex",
    flexDirection: "column",
    gap:           "2px",
  },
  tlTime: {
    fontSize: "0.65rem",
    color:    "#4b5563",
  },
  tlPlate: {
    fontSize:   "0.78rem",
    color:      "#cbd5e1",
    fontWeight: 500,
  },
  tlDir: {
    fontSize:   "0.68rem",
    fontWeight: 600,
    display:    "flex",
    alignItems: "center",
    gap:        "3px",
  },
  plateList: {
    borderTop: "1px solid #1e2535",
    padding:   "10px 0",
  },
  plateRow: {
    display:        "flex",
    justifyContent: "space-between",
    alignItems:     "center",
    padding:        "6px 16px",
    borderBottom:   "1px solid #0d1117",
  },
  plateNum: {
    fontSize:     "0.78rem",
    color:        "#e2e8f0",
    fontWeight:   600,
    border:       "1px solid",
    borderRadius: "3px",
    padding:      "1px 6px",
    fontFamily:   "monospace",
  },
  plateTime: {
    fontSize: "0.65rem",
    color:    "#4b5563",
  },
};
