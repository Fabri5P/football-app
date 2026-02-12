# 📌 GUÍA: Subir Proyecto a GitHub

## 🔧 PASO 1: Configurar Git (Primera vez solamente)

Si es la primera vez que usas Git en tu computadora:

```bash
# Configura tu nombre
git config --global user.name "Tu Nombre"

# Configura tu email (el mismo de GitHub)
git config --global user.email "tu-email@example.com"

# Verifica la configuración
git config --list
```

## 📁 PASO 2: Crear Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com)
2. Inicia sesión (o crea una cuenta si no tienes)
3. Click en el botón **"New"** (o "+" → New repository)
4. Llena los datos:
   - Repository name: `football-app`
   - Description: "Aplicación React de estadísticas de fútbol"
   - Public o Private (según prefieras)
   - **NO marques** "Add README" (ya lo tenemos)
5. Click en **"Create repository"**

## 🚀 PASO 3: Subir el Proyecto desde tu Computadora

### Abrir Terminal en la Carpeta del Proyecto

**Opción A - Desde VS Code:**
1. Abre VS Code con tu proyecto
2. Presiona `Ctrl + Ñ` para abrir la terminal
3. Asegúrate de estar en la carpeta raíz del proyecto

**Opción B - Desde CMD:**
1. Abre CMD (Símbolo del sistema)
2. Navega a la carpeta del proyecto:
   ```bash
   cd C:\ruta\a\tu\football-app
   ```

### Ejecutar Comandos de Git

```bash
# 1. Inicializar Git en el proyecto
git init

# 2. Agregar todos los archivos al staging
git add .

# 3. Crear el primer commit
git commit -m "Initial commit - Football Stats App"

# 4. Renombrar la rama a 'main'
git branch -M main

# 5. Conectar con tu repositorio de GitHub
# ⚠️ REEMPLAZA 'TU-USUARIO' con tu usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/football-app.git

# 6. Subir el código a GitHub
git push -u origin main
```

## 🔑 Autenticación en GitHub

Cuando hagas `git push`, GitHub te pedirá autenticación:

### Método Recomendado: Personal Access Token

1. Ve a GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. Dale un nombre: "Football App"
5. Selecciona el scope: `repo` (marcar toda la sección)
6. Click en **Generate token**
7. **COPIA EL TOKEN** (solo se muestra una vez)
8. Cuando Git te pida la contraseña, **pega el token** en vez de tu contraseña

### Método Alternativo: GitHub Desktop

Si prefieres una interfaz gráfica:
1. Descarga [GitHub Desktop](https://desktop.github.com/)
2. Instala y abre la aplicación
3. File → Add Local Repository
4. Selecciona la carpeta `football-app`
5. Publish repository

## 📝 PASO 4: Verificar que Subió Correctamente

1. Ve a tu repositorio en GitHub: `https://github.com/TU-USUARIO/football-app`
2. Deberías ver todos tus archivos
3. El README.md se mostrará automáticamente en la página principal

## 🔄 Comandos para Futuras Actualizaciones

Cuando hagas cambios en el código:

```bash
# 1. Ver qué archivos cambiaron
git status

# 2. Agregar los cambios
git add .

# 3. Hacer commit con mensaje descriptivo
git commit -m "Descripción de los cambios"

# 4. Subir a GitHub
git push
```

## ❓ Solución de Problemas Comunes

### Error: "git no se reconoce como comando"

**Solución:**
1. Descarga Git desde: https://git-scm.com/downloads
2. Instala Git
3. Reinicia la terminal

### Error: "remote origin already exists"

**Solución:**
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/football-app.git
```

### Error: "failed to push some refs"

**Solución:**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Olvidé mi Token de GitHub

**Solución:**
1. Ve a GitHub → Settings → Developer settings → Personal access tokens
2. Genera un nuevo token
3. Cuando Git pida contraseña, usa el nuevo token

## 📧 Compartir el Repositorio

Para compartir tu proyecto:

1. Copia la URL: `https://github.com/TU-USUARIO/football-app`
2. Envíala a tu profesor/compañeros
3. Ellos pueden:
   - Ver el código directamente en GitHub
   - Clonar el proyecto con: `git clone https://github.com/TU-USUARIO/football-app.git`

## ✅ Checklist Final

- [ ] Todos los archivos están en GitHub
- [ ] El README.md se ve correctamente
- [ ] El archivo .gitignore está funcionando (node_modules NO debe aparecer)
- [ ] Las instrucciones de instalación están claras
- [ ] Has compartido la URL del repositorio

## 🎓 Comandos Git Útiles

```bash
# Ver historial de commits
git log

# Ver cambios antes de commit
git diff

# Deshacer cambios locales (antes de commit)
git checkout -- nombre-archivo.js

# Crear nueva rama
git checkout -b nombre-rama

# Cambiar de rama
git checkout nombre-rama

# Ver ramas
git branch
```

---

💡 **Tip**: Siempre haz commits frecuentes con mensajes descriptivos. Es mejor hacer muchos commits pequeños que uno grande.
