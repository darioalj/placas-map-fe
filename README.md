# Placas — Mapa en tiempo real

Visualiza detecciones de placas desde Firestore sobre un mapa oscuro con rutas por ubicación.

## Configuración

### 1. Credenciales de Firebase

Edita `src/firebase.js` con los datos de tu proyecto:

```js
const firebaseConfig = {
  apiKey:            "...",
  authDomain:        "...",
  projectId:         "...",
  storageBucket:     "...",
  messagingSenderId: "...",
  appId:             "...",
};
```

Los encuentras en Firebase Console > Configuración del proyecto > Tus apps > Web.

### 2. Reglas de Firestore

En Firebase Console > Firestore > Reglas, permite lectura pública (o ajusta según tus necesidades):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /detecciones/{id} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Desarrollo local

```bash
npm start
```

### 5. Desplegar en Firebase Hosting

```bash
# Primera vez
npm install -g firebase-tools
firebase login
firebase use TU_PROJECT_ID   # o edita .firebaserc

# Construir y desplegar
npm run build
firebase deploy --only hosting
```

La URL quedará en: `https://TU_PROJECT_ID.web.app`

## Estructura de datos esperada en Firestore

Colección: `detecciones`

```json
{
  "placa":         "ABC123",
  "confianza":     0.9512,
  "timestamp":     "2024-01-15T10:30:00",
  "latitud":       -12.1219,
  "longitud":      -77.0297,
  "ubicacion":     "Miraflores, Lima",
  "imagen_nombre": "ABC123_20240115_103000.jpg"
}
```

## Funcionalidades

- Rutas por ubicación, cada una con color propio
- Flechas de dirección calculadas entre puntos consecutivos
- Timeline con dirección cardinal por intervalo de tiempo
- Click en ruta o punto para ver el detalle
- Actualización en tiempo real vía Firestore `onSnapshot`
- Mapa oscuro (CartoDB Dark Matter)
