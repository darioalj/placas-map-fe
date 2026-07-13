// src/App.jsx
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";
import { buildRoutes } from "./utils/routes";
import Sidebar from "./components/Sidebar";
import MapView  from "./components/MapView";

export default function App() {
  const [detecciones, setDetecciones] = useState([]);
  const [selected,    setSelected]    = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);

  useEffect(() => {
    const q = query(
      collection(db, "detecciones"),
      orderBy("timestamp", "asc")
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setDetecciones(docs);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("No se pudo conectar con Firestore.");
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const routes = buildRoutes(detecciones);

  if (loading) {
    return (
      <div style={styles.center}>
        <span style={styles.loadingText}>Cargando datos...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.center}>
        <span style={styles.errorText}>{error}</span>
      </div>
    );
  }

  return (
    <div style={styles.root}>
      <Sidebar
        routes={routes}
        selected={selected}
        onSelect={setSelected}
        total={detecciones.length}
      />
      <MapView
        routes={routes}
        selected={selected}
        onSelect={setSelected}
      />
    </div>
  );
}

const styles = {
  root: {
    display:  "flex",
    height:   "100vh",
    width:    "100vw",
    overflow: "hidden",
    background: "#0d1117",
  },
  center: {
    display:         "flex",
    height:          "100vh",
    width:           "100vw",
    alignItems:      "center",
    justifyContent:  "center",
    background:      "#0d1117",
    fontFamily:      "'Inter', sans-serif",
  },
  loadingText: {
    color:    "#4b5563",
    fontSize: "0.85rem",
  },
  errorText: {
    color:    "#ef4444",
    fontSize: "0.85rem",
  },
};
