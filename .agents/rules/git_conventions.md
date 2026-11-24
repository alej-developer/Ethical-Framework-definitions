# Normas de Control de Versiones y Mensajes de Commit

<!-- EN: Workspace rule enforcing Spanish Conventional Commits and zero emoji policy. | ES: Regla del espacio de trabajo que impone Conventional Commits en espanol y politica de cero emojis. -->

1. **Formato Obligatorio (Conventional Commits en español)**:
   - Todos los mensajes de commit deben redactarse obligatoriamente en **español** siguiendo el formato:
     `<tipo>(<alcance>): <descripción en infinitivo>` (el alcance es opcional cuando el cambio es transversal).
   - Tipos permitidos:
     - `feat`: nueva funcionalidad o capacidad visible.
     - `fix`: corrección de errores, fallos de estabilidad o seguridad.
     - `docs`: cambios en documentación, guías o reglas.
     - `refactor`: reestructuración interna sin cambiar comportamiento externo.
     - `style`: ajustes de estilo visual o formato sin cambios lógicos.
     - `test`: adición o corrección de pruebas automatizadas.
     - `ci`: cambios en integración continua, workflows o automatización.
     - `chore`: mantenimiento general, dependencias o configuración.
   - Ejemplos válidos:
     - `feat(frontend): incorporar mapa mundial interactivo de legislacion`
     - `fix(backend): corregir anotaciones de tipado en pruebas de API`
     - `docs(readme): actualizar arquitectura de marcos regulatorios`

2. **Política Estricta de Cero Emojis**:
   - Prohibido el uso de cualquier emoji en los mensajes de commit, descripciones de cambios o etiquetas de versiones.
