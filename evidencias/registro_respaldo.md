# Respaldo y recuperación

Procedimiento: detener servicio, ejecutar backup hacia directorio fuera del origen, conservar manifiesto y permisos, verificar restore en destino limpio. El detalle está en docs/manual_tecnico.md.

Ensayo efectivamente ejecutado: tests/persistence-backup.test.mjs creó datos ficticios en directorio temporal, cerró SQLite, rechazó respaldo con bloqueo de servidor, copió conjunto, restauró destino limpio, comprobó respuestas/huella y rechazó copia corrupta. El ensayo es local y automatizado; no acredita un respaldo periódico del repositorio ni la recuperación de un volumen Docker.

| Fecha real del respaldo del equipo | Operador | Origen/destino privado | Huella/manifiesto | Restore probado y resultado |
| --- | --- | --- | --- | --- |
| [pendiente] | [pendiente] | [registrar sin publicar secretos] | [pendiente] | [pendiente] |

Periodicidad/responsable del repositorio remoto: [acordar]. No registrar periodicidad como cumplida antes de ejecutarla.
