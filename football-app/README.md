# ⚽ Football Stats - Aplicación React

Aplicación web desarrollada en React que consume la API pública de TheSportsDB para mostrar información de equipos de fútbol de las principales ligas europeas.

## 🎯 Funcionalidades

- ✅ Listado de las 5 principales ligas europeas
- ✅ Visualización de equipos por liga seleccionada
- ✅ Información detallada de cada equipo:
  - Nombre del equipo
  - Escudo oficial
  - País
  - Estadio
  - Año de fundación
  - Descripción
  - Imagen del estadio
- ✅ Últimos 5 partidos jugados con:
  - Fecha del partido
  - Resultado (marcador)
  - Indicador visual de victoria/empate/derrota

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **Axios** - Consumo de API REST
- **CSS3** - Estilos personalizados
- **TheSportsDB API** - API pública de datos deportivos

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [npm](https://www.npmjs.com/) (viene incluido con Node.js)
- [Git](https://git-scm.com/)

## 🚀 Instalación y Ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/football-app.git
cd football-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar la aplicación

```bash
npm start
```

La aplicación se abrirá automáticamente en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
football-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Cabecera de la aplicación
│   │   ├── Header.css
│   │   ├── LeagueList.jsx       # Lista de ligas disponibles
│   │   ├── TeamCard.jsx         # Tarjeta individual de equipo
│   │   ├── TeamDetails.jsx      # Vista detallada del equipo
│   │   ├── TeamDetails.css
│   │   ├── MatchList.jsx        # Lista de últimos partidos
│   │   └── MatchList.css
│   ├── App.js                   # Componente principal
│   ├── App.css
│   ├── index.js                 # Punto de entrada
│   └── index.css                # Estilos globales
├── package.json
├── .gitignore
└── README.md
```

## 🎨 Características Técnicas

### Hooks de React Utilizados

- **useState**: Manejo de estado para ligas, equipos, partidos y vista activa
- **useEffect**: Carga de datos desde la API cuando cambia el estado

### Componentes Reutilizables

Todos los componentes están diseñados para ser reutilizables:
- `Header`: Cabecera común para toda la aplicación
- `LeagueList`: Puede mostrar cualquier conjunto de ligas
- `TeamCard`: Presenta información básica de cualquier equipo
- `TeamDetails`: Muestra detalles completos de cualquier equipo
- `MatchList`: Lista partidos de cualquier equipo

### Manejo de Estados

- **Loading**: Indicador visual mientras se cargan los datos
- **Error**: Mensajes de error amigables para el usuario
- **Empty State**: Mensaje cuando no hay datos disponibles

### Responsive Design

La aplicación es completamente responsive y se adapta a:
- 📱 Móviles (320px - 767px)
- 📱 Tablets (768px - 1023px)
- 💻 Desktop (1024px+)

## 🌐 API Utilizada

**TheSportsDB API** - [https://www.thesportsdb.com/api.php](https://www.thesportsdb.com/api.php)

### Endpoints utilizados:

1. **Obtener equipos por liga**
   ```
   GET https://www.thesportsdb.com/api/v1/json/3/lookup_all_teams.php?id={leagueId}
   ```

2. **Obtener últimos partidos de un equipo**
   ```
   GET https://www.thesportsdb.com/api/v1/json/3/eventslast.php?id={teamId}
   ```

### IDs de Ligas:
- English Premier League: `4328`
- Spanish La Liga: `4335`
- German Bundesliga: `4331`
- Italian Serie A: `4332`
- French Ligue 1: `4334`

## 📸 Capturas de Pantalla

### Vista de Ligas
![Vista de Ligas](docs/screenshot-leagues.png)

### Vista de Equipos
![Vista de Equipos](docs/screenshot-teams.png)

### Detalles del Equipo
![Detalles](docs/screenshot-details.png)

## 🧪 Testing

Para ejecutar los tests:

```bash
npm test
```

## 📦 Build para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `build/`

## 🔧 Configuración Adicional

### Variables de Entorno (Opcional)

Puedes crear un archivo `.env` en la raíz del proyecto para configurar variables:

```env
REACT_APP_API_URL=https://www.thesportsdb.com/api/v1/json/3
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

## 📝 Notas Importantes

- La API de TheSportsDB es gratuita y no requiere autenticación
- Algunos equipos pueden no tener todas las imágenes disponibles
- La información está en inglés y español dependiendo de la disponibilidad

## 🐛 Solución de Problemas

### Error: "Cannot find module 'axios'"
```bash
npm install axios
```

### Error: Puerto 3000 en uso
```bash
# En Windows
netstat -ano | findstr :3000
taskkill /PID [número] /F
```

### Limpiar caché de npm
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tu-email@example.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [TheSportsDB](https://www.thesportsdb.com/) por proporcionar la API gratuita
- [React](https://react.dev/) por el excelente framework
- [Create React App](https://create-react-app.dev/) por la configuración inicial

---

⭐ Si te gustó este proyecto, ¡dale una estrella en GitHub!
