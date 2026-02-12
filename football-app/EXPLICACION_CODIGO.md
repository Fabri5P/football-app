# 📖 EXPLICACIÓN DEL CÓDIGO

Esta guía te ayudará a entender CÓMO funciona el código y QUÉ hace cada parte.

---

## 🎯 Flujo General de la Aplicación

```
1. Usuario abre la app
2. Ve lista de ligas (Premier League, La Liga, etc.)
3. Selecciona una liga
4. App llama a la API para obtener equipos
5. Muestra equipos de esa liga
6. Usuario selecciona un equipo
7. App llama a la API para obtener partidos
8. Muestra detalles del equipo + últimos 5 partidos
```

---

## 📁 Estructura de Archivos Explicada

### `src/index.js` - Punto de entrada
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```
**¿Qué hace?**
- Es el primer archivo que se ejecuta
- Monta el componente `App` en el HTML (en el div con id="root")
- Similar a encender un motor

---

### `src/App.js` - Cerebro de la aplicación

**Estados (useState):**
```javascript
const [leagues] = useState([...]);          // Lista de ligas
const [selectedLeague, setSelectedLeague] = useState(null);  // Liga seleccionada
const [teams, setTeams] = useState([]);     // Equipos de la liga
const [selectedTeam, setSelectedTeam] = useState(null);      // Equipo seleccionado
const [loading, setLoading] = useState(false);   // Está cargando datos?
const [error, setError] = useState(null);   // Hay algún error?
```

**¿Qué es useState?**
- Es como una variable, pero "especial"
- Cuando cambia, React actualiza la pantalla automáticamente
- `setSelectedLeague(liga)` → cambia el valor y actualiza la UI

**Efecto (useEffect):**
```javascript
useEffect(() => {
  if (selectedLeague) {
    fetchTeams(selectedLeague.id);
  }
}, [selectedLeague]);
```

**¿Qué hace?**
- Se ejecuta CADA VEZ que `selectedLeague` cambia
- Si hay una liga seleccionada, llama a `fetchTeams()`
- Es perfecto para llamadas a API

**Función fetchTeams:**
```javascript
const fetchTeams = async (leagueId) => {
  setLoading(true);  // Muestra "Cargando..."
  
  try {
    const response = await axios.get(url);  // Llama a la API
    setTeams(response.data.teams);  // Guarda los equipos
  } catch (err) {
    setError('Error...');  // Si falla, guarda el error
  } finally {
    setLoading(false);  // Oculta "Cargando..."
  }
};
```

**¿Por qué async/await?**
- Las llamadas a API tardan tiempo
- `await` espera la respuesta antes de continuar
- `async` permite usar `await`

---

### `src/components/Header.jsx` - Cabecera

```javascript
function Header() {
  return (
    <header className="header">
      <h1>Football Stats</h1>
      <p>Datos en tiempo real</p>
    </header>
  );
}
```

**¿Qué hace?**
- Es un componente simple
- Solo muestra el título
- Se usa en `App.js`: `<Header />`

---

### `src/components/LeagueList.jsx` - Lista de ligas

```javascript
function LeagueList({ leagues, onSelect }) {
  return (
    <div className="leagues-grid">
      {leagues.map((league) => (
        <div key={league.id} onClick={() => onSelect(league)}>
          <h3>{league.name}</h3>
        </div>
      ))}
    </div>
  );
}
```

**Props explicados:**
- `leagues`: Array de ligas que recibe del padre (App.js)
- `onSelect`: Función que se ejecuta al hacer click

**¿Qué es .map()?**
```javascript
[1, 2, 3].map(num => num * 2)  // Resultado: [2, 4, 6]
```
- Transforma cada elemento del array
- En este caso: transforma cada liga en un div

**¿Por qué key={league.id}?**
- React necesita identificar cada elemento
- Mejora el rendimiento

---

### `src/components/TeamCard.jsx` - Tarjeta de equipo

```javascript
function TeamCard({ team, onClick }) {
  return (
    <div className="team-card" onClick={onClick}>
      <img src={team.strTeamBadge} alt={team.strTeam} />
      <h3>{team.strTeam}</h3>
      <p>{team.strCountry}</p>
      <p>{team.strStadium}</p>
    </div>
  );
}
```

**¿Qué hace?**
- Recibe un `team` (objeto con datos del equipo)
- Recibe `onClick` (función a ejecutar al hacer click)
- Muestra: escudo, nombre, país, estadio

**Uso en App.js:**
```javascript
<TeamCard 
  team={equipoManchester}
  onClick={() => handleTeamSelect(equipoManchester)}
/>
```

---

### `src/components/TeamDetails.jsx` - Detalles del equipo

**Estado local:**
```javascript
const [matches, setMatches] = useState([]);
```
- Este componente tiene su PROPIO estado
- Guarda los partidos del equipo

**Efecto:**
```javascript
useEffect(() => {
  fetchLastMatches();
}, [team]);
```
- Cuando cambia el `team`, busca sus partidos

**Función fetchLastMatches:**
```javascript
const fetchLastMatches = async () => {
  const response = await axios.get(url);
  setMatches(response.data.results.slice(0, 5));  // Solo 5 partidos
};
```

---

### `src/components/MatchList.jsx` - Lista de partidos

**Función formatDate:**
```javascript
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};
```
- Convierte "2024-01-15" → "15 de enero de 2024"

**Función getMatchResult:**
```javascript
const getMatchResult = (match) => {
  if (homeScore > awayScore) return 'win';
  if (homeScore < awayScore) return 'loss';
  return 'draw';
};
```
- Determina si ganó, perdió o empató

---

## 🔄 Flujo de Datos (Props)

```
App.js (padre)
  |
  ├─> Header.jsx
  |
  ├─> LeagueList.jsx
  |     └─ recibe: leagues, onSelect
  |
  ├─> TeamCard.jsx
  |     └─ recibe: team, onClick
  |
  └─> TeamDetails.jsx
        └─ recibe: team, onBack
        └─ contiene: MatchList.jsx
              └─ recibe: matches, teamId
```

**Regla de oro:**
- Los datos fluyen de ARRIBA hacia ABAJO
- Los eventos fluyen de ABAJO hacia ARRIBA

---

## 🎨 Estilos CSS

### Variables CSS (index.css)
```css
:root {
  --bright-green: #00ff87;
  --pitch-green: #1a5f3f;
}
```
- Define colores reutilizables
- Uso: `color: var(--bright-green);`

### Animaciones
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.team-card {
  animation: fadeIn 0.6s ease-out;
}
```
- Define una animación
- Se aplica a los elementos

### Media Queries (Responsive)
```css
@media (max-width: 768px) {
  .teams-grid {
    grid-template-columns: 1fr;
  }
}
```
- En pantallas menores a 768px
- Cambia a 1 columna

---

## 🌐 API - TheSportsDB

### Endpoint 1: Obtener equipos
```
https://www.thesportsdb.com/api/v1/json/3/lookup_all_teams.php?id=4328
```
**Parámetros:**
- `id`: ID de la liga (4328 = Premier League)

**Respuesta:**
```json
{
  "teams": [
    {
      "idTeam": "133604",
      "strTeam": "Manchester United",
      "strStadium": "Old Trafford",
      "strTeamBadge": "https://...",
      ...
    }
  ]
}
```

### Endpoint 2: Obtener partidos
```
https://www.thesportsdb.com/api/v1/json/3/eventslast.php?id=133604
```
**Parámetros:**
- `id`: ID del equipo

**Respuesta:**
```json
{
  "results": [
    {
      "idEvent": "1234",
      "strHomeTeam": "Manchester United",
      "strAwayTeam": "Liverpool",
      "intHomeScore": "2",
      "intAwayScore": "1",
      "dateEvent": "2024-01-15"
    }
  ]
}
```

---

## 🔍 Conceptos Clave

### 1. Componente
```javascript
function MiComponente({ prop1, prop2 }) {
  return <div>Hola</div>;
}
```
- Función que retorna JSX (HTML)
- Puede recibir props
- Reutilizable

### 2. JSX
```javascript
const element = <h1>Hola {nombre}</h1>;
```
- HTML dentro de JavaScript
- Usa `{}` para código JS
- Se convierte a JavaScript real

### 3. Estado (State)
```javascript
const [contador, setContador] = useState(0);
```
- Datos que pueden cambiar
- Cuando cambia, React actualiza la UI

### 4. Efecto (Effect)
```javascript
useEffect(() => {
  // código
}, [dependencia]);
```
- Se ejecuta cuando la dependencia cambia
- Útil para APIs, timers, etc.

### 5. Props
```javascript
<Hijo nombre="Juan" edad={25} />
```
- Datos que se pasan de padre a hijo
- Solo lectura (no se pueden modificar)

---

## 🎓 Preguntas Comunes

**P: ¿Por qué usar componentes?**
R: Para reutilizar código y mantenerlo organizado

**P: ¿Cuándo usar useState?**
R: Cuando necesitas guardar datos que pueden cambiar

**P: ¿Cuándo usar useEffect?**
R: Para llamadas a API o efectos secundarios

**P: ¿Por qué async/await?**
R: Porque las APIs tardan tiempo, y queremos esperar la respuesta

**P: ¿Qué es axios?**
R: Una librería para hacer peticiones HTTP más fácilmente

---

## 💡 Modificaciones Sugeridas

### 1. Cambiar cantidad de partidos
En `TeamDetails.jsx`:
```javascript
// De esto:
setMatches(response.data.results.slice(0, 5));

// A esto:
setMatches(response.data.results.slice(0, 10));  // 10 partidos
```

### 2. Agregar más ligas
En `App.js`:
```javascript
const [leagues] = useState([
  { id: '4328', name: 'English Premier League', sport: 'Soccer' },
  // Agrega aquí:
  { id: '4346', name: 'UEFA Champions League', sport: 'Soccer' },
]);
```

### 3. Cambiar colores
En `index.css`:
```css
:root {
  --bright-green: #00ff87;  /* Cambia este */
  --pitch-green: #1a5f3f;   /* Y este */
}
```

---

## 🚀 Próximos Pasos

1. ✅ Lee TODO este archivo
2. ✅ Abre cada componente y compáralo con las explicaciones
3. ✅ Haz pequeños cambios (colores, textos)
4. ✅ Experimenta agregando `console.log()` para ver los datos
5. ✅ Practica explicando el código en voz alta

---

¡Con esto estás listo para entender y explicar tu proyecto! 💪
