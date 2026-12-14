# Registro de respaldo y recuperación

## Procedimiento

1. Detener el servidor (npm start).
2. Ejecutar `npm run backup -- --output ./backups/AAAA-MM-DD`.
3. Verificar el manifiesto generado (archivos, tamaños y huellas SHA-256).
4. Probar la restauración en un directorio limpio con `npm run restore -- --input ./backups/AAAA-MM-DD --target ./data-restaurada`.

El repositorio de código se respalda en GitHub con cada push. La prueba automatizada tests/persistence-backup.test.mjs verifica el respaldo, la restauración en destino limpio y el rechazo de una copia corrupta.

## Registro

| Fecha | Responsable | Tipo (código / base de datos) | Destino | Restauración probada |
| --- | --- | --- | --- | --- |
| [fecha] | [Nombre] | Código | GitHub (push a main) | — |
| [fecha] | [Nombre] | Base de datos | ./backups/[fecha] | [Sí / No] |
| 13-dic-2026 | Prueba asistida por IA; revisa [Nombre] | Base de datos y evidencias (5 archivos, 476 KB) | Carpeta temporal respaldo-2026-12-13 | Sí: mismos conteos en 7 tablas, integrity_check ok, servidor /health ok. Copia alterada y destino no vacío rechazados |

El detalle de la prueba del 13-dic-2026 está en [prueba_instalacion.md](prueba_instalacion.md).
