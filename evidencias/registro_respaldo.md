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
