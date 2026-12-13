# Manual técnico de instalación y operación

## Requisitos y estructura

Utilizar Node.js 24.15.0 o posterior de la rama 24, npm y almacenamiento local con al menos 5 GiB para la demostración. La solución usa SQLite integrado en node:sqlite y un solo proceso escritor. No requiere instalar PostgreSQL, MySQL ni un contenedor separado para SQLite.

El código fuente está en src; el contenido de inserción en seed; las pruebas en tests; los comandos en scripts; los editables en docs y evidencias; los productos compartibles en entregables. Datos privados y .env quedan excluidos de Git. Mantener package-lock.json y utilizar npm ci para reproducibilidad.

## Instalación local

1. Copiar/clonar el proyecto y abrir terminal en su raíz.
2. Ejecutar npm ci --ignore-scripts. No se descargan navegadores automáticamente.
3. Copiar .env.example a .env. Generar SESSION_SECRET mediante crypto.randomBytes(32) y pegar el valor sin publicarlo.
4. Definir DATA_DIR y APP_BASE_URL; el valor predeterminado de base es http://localhost:3000.
5. Ejecutar npm run db:migrate y npm run seed:catalog con el servicio detenido.
6. Ejecutar npm run admin:create -- --name "Administrador" --email "admin@example.org". Introducir contraseña oculta de 12–128 caracteres. El comando no vuelve a crear un administrador cuando ya existe uno activo.
7. Ejecutar npm start y abrir /health y /login. Crear usuarios, ámbitos y asignaciones desde administración.

Para demo definir las tres variables DEMO_*_PASSWORD y ejecutar npm run seed:demo explícitamente en una instalación separada. Las cuentas y contraseña de ejemplo están en README. Repetir la carga no debe revertir cambios administrativos; el catálogo existente se preserva.

## Configuración

Todos los procesos cargan .env de la raíz con la API nativa de Node. El entorno exportado prevalece sobre el archivo. Los requisitos se validan según propósito: servidor necesita secreto; mantenimiento no exige fuentes tipográficas; documentos necesitan las tres variantes autorizadas de Times New Roman. Las rutas relativas de configuración se interpretan desde la raíz, no desde el directorio actual del invocador. Los argumentos de backup/restore se resuelven respecto de la terminal; ejecutar los comandos documentados desde la raíz.

| Variable | Uso |
| --- | --- |
| PORT / APP_BASE_URL | Puerto interno local y origen válido de solicitudes |
| DATA_DIR | Base iso-guia.sqlite, uploads, tmp, reports y logs |
| SESSION_SECRET | Secreto aleatorio, al menos 32 bytes; nunca publicar |
| COOKIE_SECURE / TRUST_PROXY | Cookies HTTPS y número de proxies controlados |
| EVIDENCE_QUOTA_BYTES | Cuota acumulada de evidencias, 2147483648 predeterminada |
| MIN_FREE_DISK_BYTES | Reserva de disco, 1073741824 predeterminada |
| MAX_CONCURRENT_UPLOADS | Máximo de cargas físicas simultáneas, dos |
| DOCUMENT_FONT_REGULAR/BOLD/ITALIC | Rutas a fuentes Times New Roman con licencia |
| PLAYWRIGHT_EXECUTABLE_PATH | Navegador para pruebas/capturas; Brave fue utilizado |

En producción usar HTTPS y COOKIE_SECURE=true. Exponer únicamente el puerto web tras un proxy de confianza. No servir DATA_DIR como carpeta estática. Los nombres físicos de evidencia son UUID y se descargan únicamente tras autorización.

## Despliegue con Docker Compose

Crear .env con secreto/origen, ejecutar docker compose build, luego docker compose run --rm app npm run db:migrate y docker compose run --rm app npm run seed:catalog. Inicializar administrador con el comando de consola en docker compose run --rm app y activar docker compose up -d. El volumen iso_data conserva base y archivos. Las variables demo no se transmiten automáticamente: deben pasarse con -e desde el entorno de terminal si se desea esa carga.

La configuración fue validada con docker compose config --quiet. El motor Docker Linux no estaba disponible en el entorno: build, up, salud dentro del contenedor y recuperación de su volumen permanecen por ejecutar. No atribuirles un resultado positivo. El usuario puede habilitar Docker Desktop y repetir el procedimiento; los archivos ya están preparados.

## Arquitectura y extensión

Las vistas no consultan SQL. Las rutas validan contratos y llaman servicios; los servicios aplican permisos, cálculo, transacciones y copias; repositorios/datos ejecutan SQL parametrizado y migraciones. El módulo compliance contiene reglas puras. Las pruebas usan inyección de base, configuración y reloj.

![Arquitectura implementada.](diagramas/arquitectura.png)

Agregar familias, perfiles, normas, apartados, ítems y enlaces desde Administración. No cambiar código para contenido compatible con la fórmula aprobada. Agregar una fórmula distinta sí requiere desarrollo y validación. La relación norma–perfil se mantiene desde el formulario de norma; se verifica misma familia.

La migración inicial registra esquema 1, claves, índices, dominios y triggers históricos. Una actualización futura debe incorporar una migración nueva respaldada y no alterar el script ya aplicado en instalaciones reales.

## Sesiones, permisos y archivos

Usuarios tienen rol global y membresías de ámbito. Consultores no escriben respuestas aunque manipulen URL o formulario. Las cargas y operaciones que esperan un hash vuelven a comprobar identidad/permisos al confirmar. La desactivación o cambio de contraseña revoca el acceso.

Express-session utiliza SQLite, idle de 30 minutos y máximo absoluto de ocho horas. Registros de revocación impiden recrear SID por peticiones tardías. No reemplazar el almacén por MemoryStore en una instalación persistente. Si se rota SESSION_SECRET, las cookies previas dejan de validarse.

Scrypt usa N=131072, r=8, p=1 y maxmem=256 MiB, dos derivaciones activas y ocho en cola. Presupuestar memoria para esos límites además del proceso y las cargas. No bajar parámetros silenciosamente ante fallos de memoria.

Uploads admite cinco referencias por respuesta y 10 MiB por archivo. Se valida contenido y extensión, se sincroniza temporal y se confirma movimiento/SQLite con compensación ante fallos ordinarios. El arranque mueve archivos huérfanos a revisión y elimina temporales abandonados. Huérfanos cuentan en cuota. Retirar referencias no purga archivos físicos; diseñar una política de retención antes de una operación prolongada.

## Respaldo, restauración y bloqueo

Detener el servicio antes de npm run backup -- --output RUTA_FUERA_DEL_ORIGEN. El comando adquiere el mismo bloqueo de instalación, cierra SQLite tras checkpoint y copia base/evidencias/reportes/logs. El manifiesto lista rutas, tamaños, SHA-256, versión de app y esquema. Mantener el respaldo fuera del directorio vivo y con permisos restrictivos: puede contener evidencias privadas.

Restaurar con npm run restore -- --input RESPALDO --target DESTINO_LIMPIO. No sobreescribe una instalación no vacía. Valida rutas, huellas, compatibilidad e integridad; limpia sesiones de la copia restaurada. Cambiar DATA_DIR hacia la instalación recuperada solo después de verificarla.

Si el proceso se interrumpe puede quedar .installation.lock. No borrarlo por antigüedad. Detener todos los procesos locales/contenedores que monten el volumen, comprobar que el PID registrado terminó y esperar más de 15 segundos sin heartbeat. Para el mismo host usar npm run maintenance:unlock -- --confirm-service-stopped --token TOKEN_DEL_OWNER. Si host/PID no puede verificarse desde ese espacio de procesos, el comando falla cerrado. La recuperación manual debe realizarse con todos los procesos detenidos, revisar owner.json, retirar solo los archivos conocidos de la marca y el directorio vacío; nunca ejecutar borrado recursivo sobre DATA_DIR. Una restauración fallida conserva marca de incompleto y requiere inspección antes de arrancar.

## Pruebas y generación documental

Ejecutar npm test para Node; npm run test:e2e para navegador; npm run test:performance para carga sintética aislada. verify:content valida mínimos e inventario normativo: su fallo por acceso/cotejo 2011 es un pendiente de contenido, no se oculta. verify:links consulta fuentes y guarda fechas/resultados sin redistribuir normas.

Con servidor demo activo, export:example usa las rutas HTTP para PDF/CSV y capture obtiene pantallas reales. docs:build genera Mermaid, PDF académicos y presentación. Requiere las fuentes configuradas y navegador para diagramas. check:artifacts comprueba estructura, archivos y correspondencia. Revisar visualmente páginas/diapositivas antes de entregar.

No modificar datos reales al ejecutar pruebas: utilizan directorios temporales. Las capturas del demo se generan con cuentas ficticias. Mantener resultados resumidos junto con editables y evitar incluir secretos, node_modules o respaldos privados en Git.

## Diagnóstico y pendientes

INSTALLATION_BUSY indica que otro proceso mantiene la instalación; detenerlo en vez de quitar su marca. VERSION_CONFLICT requiere recarga consciente. STORAGE_LIMIT indica cuota/reserva agotada; ampliar almacenamiento o revisar política preservando historia. EVIDENCE_UNAVAILABLE indica archivo ausente/huella distinta; recuperar desde respaldo sin reescribir evaluación cerrada.

Pendientes de aceptación: cotejar todas las tareas del Básico 2011 mediante fuente autorizada; ensayar contenedor y otra máquina; revisar con usuario nuevo; completar identidades/roles/fechas y validaciones humanas. La documentación y el inventario deben actualizarse cuando esos hechos ocurran.
