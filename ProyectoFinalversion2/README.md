# Habit Tracker Pro

## Descripción
Habit Tracker Pro es una aplicación web desarrollada con HTML, CSS y JavaScript Vanilla para crear usuarios, gestionar hábitos, registrar progreso, visualizar estadísticas y usar un sistema de gamificación con XP, niveles y logros.

La persistencia se realiza con `localStorage`, sin backend ni base de datos.

## Funcionalidades
- Crear usuarios con username único
- Cambiar entre usuarios
- CRUD completo de hábitos
- Registro diario de progreso
- Edición de registros anteriores
- Estadísticas generales y por hábito
- Rachas
- XP, niveles y logros
- Historial reciente
- Exportación e importación JSON

## Tecnologías
- HTML5
- CSS3
- JavaScript Vanilla
- localStorage

## Cómo ejecutar
1. Guardar los archivos:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
2. Abrir `index.html` en el navegador

## Estructura de datos
La aplicación usa `localStorage` con una estructura general como esta:

```json
{
  "users": [
    {
      "id": "user_1",
      "username": "alejandro",
      "habits": [],
      "xp": 0,
      "level": 1,
      "achievements": [],
      "history": []
    }
  ],
  "activeUserId": "user_1"
}