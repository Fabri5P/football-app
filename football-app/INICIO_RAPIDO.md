# ⚡ INICIO RÁPIDO - Windows

## 🎯 ¿Primera vez con React? Sigue estos pasos:

### PASO 1: Instalar Node.js (Si no lo tienes)
1. Ve a: https://nodejs.org/
2. Descarga la versión **LTS** (recomendada)
3. Ejecuta el instalador → Siguiente → Siguiente → Instalar
4. **Verifica** abriendo CMD y escribiendo:
   ```
   node --version
   ```
   Debe mostrar algo como `v20.x.x`

---

### PASO 2: Abrir el Proyecto
1. Descarga/extrae la carpeta `football-app`
2. Click derecho en la carpeta → "Abrir con Code" (Visual Studio Code)
   - Si no tienes VS Code, descárgalo de: https://code.visualstudio.com/

---

### PASO 3: Instalar Dependencias
1. En VS Code, presiona `Ctrl + Ñ` (abre la terminal)
2. Escribe:
   ```bash
   npm install
   ```
3. Espera 2-3 minutos (se descargan todas las librerías necesarias)

---

### PASO 4: Ejecutar la Aplicación
1. En la misma terminal, escribe:
   ```bash
   npm start
   ```
2. Espera unos segundos
3. Se abrirá automáticamente en tu navegador: http://localhost:3000
4. ¡LISTO! 🎉

---

## 🎮 Cómo Usar la Aplicación

1. **Selecciona una liga** (English Premier League, La Liga, etc.)
2. **Click en un equipo** para ver más información
3. **Navega** con los botones "Volver"

---

## 🛑 Detener la Aplicación

En la terminal de VS Code:
1. Presiona `Ctrl + C`
2. Confirma con `S` (Sí)

---

## 🔧 Si algo sale mal...

### Error: "npm no se reconoce"
→ Instala Node.js (Paso 1) y reinicia VS Code

### Error: "Cannot find module"
→ Ejecuta: `npm install`

### Error: "Puerto 3000 en uso"
→ En CMD:
```
netstat -ano | findstr :3000
taskkill /PID [el número que aparece] /F
```

### Página en blanco
→ Verifica que ejecutaste `npm install` primero
→ Recarga la página con F5

---

## 📚 Siguientes Pasos

1. ✅ Probar todas las funcionalidades
2. ✅ Leer `README.md` para entender el código
3. ✅ Leer `GUIA_GIT.md` para subirlo a GitHub
4. ✅ Practicar explicando el código

---

## 💡 Comandos Útiles

```bash
# Ver en el navegador
npm start

# Detener aplicación
Ctrl + C

# Reinstalar dependencias
npm install

# Limpiar caché
npm cache clean --force
```

---

## 🎓 Recursos de Aprendizaje

- **React Oficial**: https://react.dev/learn
- **JavaScript ES6**: https://www.w3schools.com/js/js_es6.asp
- **Git & GitHub**: https://www.youtube.com/watch?v=HiXLkL42tMU

---

¿Listo para empezar? ¡Ejecuta `npm install` y luego `npm start`! 🚀
