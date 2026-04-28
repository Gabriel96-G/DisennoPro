# Habit Tracker Pro

## Descripción del proyecto

Habit Tracker Pro es una aplicación web desarrollada con HTML, CSS y JavaScript vanilla para el seguimiento de hábitos personales.

La aplicación permite:
- Crear cuentas con username único.
- Cambiar entre usuarios.
- Crear, editar, archivar y eliminar hábitos.
- Registrar progreso diario y editar registros anteriores.
- Visualizar progreso del día y de la semana.
- Consultar estadísticas generales y por hábito.
- Usar un sistema de gamificación con XP, niveles y logros.
- Ver historial reciente de actividad.
- Exportar e importar datos del usuario en formato JSON.
- Persistir toda la información en `localStorage`.

## Cómo ejecutarlo

1. Descargar o copiar los archivos:
   - `index.html`
   - `styles.css`
   - `script.js`

2. Guardarlos en la misma carpeta.

3. Abrir `index.html` en el navegador.

No se necesita backend ni instalación adicional.

## Modelo de datos utilizado

La aplicación guarda toda la información en `localStorage` con una estructura general como esta:

```json
{
  "users": [
    {
      "id": "user_123",
      "username": "alejandro",
      "habits": [
        {
          "id": "habit_456",
          "name": "Tomar agua",
          "category": "Salud",
          "type": "cantidad",
          "frequency": "diaria",
          "target": 8,
          "archived": false,
          "createdAt": "2026-04-11T12:00:00.000Z",
          "records": {
            "2026-04-11": {
              "completed": true,
              "value": 8,
              "updatedAt": "2026-04-11T16:30:00.000Z"
            }
          }
        }
      ],
      "xp": 120,
      "level": 2,
      "achievements": [
        {
          "id": "first_habit",
          "unlockedAt": "2026-04-11T12:10:00.000Z"
        }
      ],
      "history": [
        {
          "id": "history_001",
          "action": "Creó el hábito \"Tomar agua\".",
          "createdAt": "2026-04-11T12:10:00.000Z"
        }
      ]
    }
  ],
  "activeUserId": "user_123"
}