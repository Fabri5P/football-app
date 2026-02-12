# 📘 GUÍA COMPLETA - Instalación y Configuración del Proyecto

## 📋 PASO 1: Instalar Node.js

1. Ve a: https://nodejs.org/
2. Descarga la versión **LTS** (recomendada)
3. Ejecuta el instalador
4. Click en "Next" hasta finalizar
5. **Verifica la instalación:**
   - Abre CMD (Símbolo del sistema)
   - Escribe: `node --version`
   - Debe mostrar algo como: `v20.x.x`
   - Escribe: `npm --version`
   - Debe mostrar algo como: `10.x.x`

## 📋 PASO 2: Instalar Visual Studio Code

1. Ve a: https://code.visualstudio.com/
2. Descarga e instala VS Code
3. Abre VS Code

## 📋 PASO 3: Crear el Proyecto React

### Opción A: Desde VS Code
1. Abre VS Code
2. Presiona `Ctrl + Ñ` o ve a Terminal → New Terminal
3. Navega a donde quieres crear el proyecto (ejemplo: Escritorio):
   ```bash
   cd Desktop
   ```
4. Crea el proyecto:
   ```bash
   npx create-react-app football-app
   ```
5. Espera 2-5 minutos mientras se instala todo

### Opción B: Desde CMD
1. Abre CMD (Símbolo del sistema)
2. Navega a tu carpeta deseada:
   ```bash
   cd Desktop
   ```
3. Crea el proyecto:
   ```bash
   npx create-react-app football-app
   ```

## 📋 PASO 4: Abrir el Proyecto en VS Code

1. En VS Code: File → Open Folder
2. Selecciona la carpeta `football-app` que se creó
3. Abre la terminal integrada: `Ctrl + Ñ`

## 📋 PASO 5: Instalar Axios (para consumir la API)

En la terminal de VS Code, escribe:
```bash
npm install axios
```

## 📋 PASO 6: Estructura de Carpetas

Dentro de `football-app/src`, vamos a crear esta estructura:

```
src/
├── components/
│   ├── Header.jsx
│   ├── LeagueList.jsx
│   ├── TeamCard.jsx
│   ├── TeamDetails.jsx
│   └── MatchList.jsx
├── App.js
├── App.css
└── index.css
```

### Cómo crear las carpetas:
1. En VS Code, en el panel izquierdo, click derecho en la carpeta `src`
2. Selecciona "New Folder"
3. Escribe: `components`

## 📋 PASO 7: Copiar los Archivos

Ahora voy a darte TODOS los archivos que necesitas. Sigue este orden:

### 7.1 Limpiar archivos existentes
1. **ELIMINA** estos archivos de la carpeta `src`:
   - `App.test.js`
   - `logo.svg`
   - `reportWebVitals.js`
   - `setupTests.js`

### 7.2 Crear los componentes
Te daré el código de cada archivo en el siguiente mensaje.

## 📋 PASO 8: Ejecutar el Proyecto

1. En la terminal de VS Code, escribe:
   ```bash
   npm start
   ```
2. Se abrirá automáticamente en tu navegador: `http://localhost:3000`
3. ¡Listo! Ya puedes ver tu aplicación funcionando

## 📋 PASO 9: Detener el Proyecto

- Presiona `Ctrl + C` en la terminal
- Confirma con `S` (Sí)

## 🔧 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar proyecto en modo desarrollo
npm start

# Crear versión de producción
npm run build
```

## ❓ Solución de Problemas Comunes

### Error: "npm no se reconoce como comando"
- Cierra y vuelve a abrir la terminal
- Reinicia VS Code
- Reinstala Node.js

### Error al instalar dependencias
```bash
npm cache clean --force
npm install
```

### Puerto 3000 ocupado
```bash
# Windows CMD
netstat -ano | findstr :3000
taskkill /PID [número] /F
```

## 📚 Recursos Adicionales

- Documentación React: https://react.dev/
- Axios: https://axios-http.com/
- TheSportsDB API: https://www.thesportsdb.com/api.php
