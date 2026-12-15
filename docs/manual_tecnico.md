# Manual técnico de instalación y operación

Este manual está dirigido a quien instala, mantiene o amplía ISO-Guía 29110. Explica qué se necesita, cómo instalar la aplicación en un equipo o en Docker, cómo configurarla, respaldarla y resolver los problemas más comunes. Todos los comandos se ejecutan en una terminal abierta en la carpeta raíz del proyecto.

## Instalador para Windows sin Docker

Para entregar el sistema al docente sin instalar herramientas de desarrollo, utilizar `entregables/ISO-Guia-29110-Windows-x64.zip`. Extraer todo y ejecutar `Instalar.cmd`. Incluye Node.js, SQLite y las dependencias de producción; funciona sin conexión para las operaciones locales. Requiere Windows 10/11 x64, navegador y 5 GiB libres. Es un ZIP con instalación asistida, no un MSI/EXE firmado.

Se instala por usuario en `%LOCALAPPDATA%\ISO-Guia-29110`, sin permisos de administrador. Los accesos **Iniciar ISO-Guia 29110** y **Detener ISO-Guia 29110** controlan el servidor local; cerrar el navegador no lo detiene. El instalador intenta el puerto 3000 y elige otro si está ocupado o reservado por Windows. El lanzador vuelve a comprobarlo en cada inicio, actualiza PORT y APP_BASE_URL juntos si cambia y abre la dirección correcta. Cuenta docente: `docente@iso-guia.local`, contraseña inicial `Demo-segura-29110!`.

La carpeta `datos` conserva SQLite y evidencias; `app/.env` conserva la configuración. Una reinstalación requiere el sistema detenido, crea un respaldo previo y no recarga respuestas de demostración sobre datos existentes. No hay reversión automática si falla una actualización. El procedimiento completo, las fuentes de construcción y la recuperación de bloqueos están en [instalador_windows.md](instalador_windows.md).

Las instrucciones de Node.js y Docker de las secciones siguientes son alternativas para ejecutar el código fuente; no son requisitos adicionales del paquete para Windows.

## Requisitos y estructura del proyecto

Se necesita Node.js 22.13 o superior (la aplicación se probó con las versiones 22.16 y 24.15), npm y al menos 5 GiB de espacio libre para la demostración. La base de datos es SQLite, que viene incluida en Node.js, así que no hace falta instalar PostgreSQL, MySQL ni un contenedor de base de datos. Para Docker se necesita además Docker Desktop.

Las carpetas del proyecto son:

| Carpeta | Contenido |
| --- | --- |
| src | Código de la aplicación: rutas, servicios, datos y vistas |
| seed | Catálogo de normas, demostración y autoevaluación del grupo |
| scripts | Comandos de instalación, mantenimiento y generación de documentos |
| tests | Pruebas automatizadas y recorridos en el navegador |
| docs y evidencias | Documentos editables y productos de trabajo del Perfil Básico |
| entregables | PDF, presentación y archivos listos para entregar |

El archivo .env y la carpeta data (con la base y las evidencias) no se suben a Git, porque contienen secretos y datos privados. El archivo package-lock.json sí se versiona, para que npm ci instale exactamente las mismas versiones en todos los equipos.

## Instalación rápida (demostración)

Son tres comandos:

```
npm ci --ignore-scripts
npm run setup
npm start
```

Luego se abre http://localhost:3000 en el navegador.

El comando setup hace por nosotros lo que antes había que hacer a mano:

1. Crea .env a partir de .env.example (si ya existe, lo conserva).
2. Genera una clave de sesión aleatoria (SESSION_SECRET) y completa las contraseñas de las cuentas de demostración.
3. Desactiva rutas de navegador o tipografías que no existen en el equipo y busca Edge, Chrome o Brave para las pruebas.
4. Crea la base de datos (db:migrate) y carga la demostración (seed:demo).

Se puede ejecutar varias veces sin duplicar datos ni cambiar una clave ya definida. Con npm run setup -- --sin-demo carga solo el catálogo de normas, sin cuentas de prueba.

Es importante entrar siempre con la misma dirección configurada en APP_BASE_URL. Para el navegador, localhost y 127.0.0.1 son orígenes distintos; si se usa el otro, el formulario de inicio de sesión responde ORIGIN_INVALID.

## Instalación paso a paso (instalación real)

Para una instalación real, sin cuentas de demostración:

1. Clonar o copiar el proyecto y abrir una terminal en su raíz.
2. Ejecutar npm ci --ignore-scripts. Este comando no descarga navegadores.
3. Copiar .env.example como .env.
4. Generar una clave con node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" y pegarla en SESSION_SECRET. Esta clave no se debe compartir ni publicar.
5. Revisar DATA_DIR (carpeta de datos) y APP_BASE_URL (dirección de acceso; por defecto http://localhost:3000).
6. Con la aplicación detenida, ejecutar npm run db:migrate y npm run seed:catalog.
7. Crear el administrador con npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org". El comando pide la contraseña sin mostrarla (de 12 a 128 caracteres) y no crea un segundo administrador si ya hay uno activo.
8. Ejecutar npm start, comprobar que /health responde y entrar por /login. Desde Administración se crean los usuarios, los ámbitos y las asignaciones.

Si se quiere la demostración, se definen las tres variables DEMO_*_PASSWORD y se ejecuta npm run seed:demo, de preferencia en una instalación separada de la real. Volver a cargar el catálogo no deshace los cambios que haya hecho el administrador.

## Configuración

Todos los comandos leen el archivo .env de la raíz. Si una variable ya está definida en la terminal, esa tiene prioridad. Las rutas relativas se interpretan desde la raíz del proyecto, así que conviene ejecutar siempre los comandos desde ahí.

| Variable | Para qué sirve |
| --- | --- |
| PORT / APP_BASE_URL | Puerto de la aplicación y dirección desde la que se aceptan solicitudes |
| DATA_DIR | Carpeta con la base iso-guia.sqlite, las evidencias, los reportes y los registros |
| SESSION_SECRET | Clave aleatoria de al menos 32 bytes; nunca se publica |
| COOKIE_SECURE / TRUST_PROXY | Cookies solo por HTTPS y número de proxies de confianza delante de la aplicación |
| EVIDENCE_QUOTA_BYTES | Espacio total para evidencias (por defecto 2 GiB) |
| MIN_FREE_DISK_BYTES | Espacio libre mínimo que se reserva en el disco (por defecto 1 GiB) |
| MAX_CONCURRENT_UPLOADS | Cargas de archivos simultáneas (por defecto 2) |
| DOCUMENT_FONT_REGULAR / BOLD / ITALIC | Tipografías Times New Roman para generar los documentos PDF |
| PLAYWRIGHT_EXECUTABLE_PATH | Navegador para las pruebas y capturas; npm run setup lo detecta si está vacío |

Cada comando valida solo lo que necesita: el servidor exige la clave de sesión, los comandos de mantenimiento no piden tipografías y la generación de documentos sí las exige.

En un servidor real se debe usar HTTPS con COOKIE_SECURE=true, exponer solo el puerto web detrás de un proxy de confianza y nunca publicar la carpeta DATA_DIR. Las evidencias se guardan con nombres aleatorios y solo se descargan después de comprobar los permisos.

## Instalación con Docker Compose

Con Docker la aplicación corre dentro de un contenedor y SQLite funciona dentro de él, sin otro servicio. Pasos:

1. Abrir Docker Desktop y tener un .env con SESSION_SECRET (npm run setup lo genera).
2. Construir la imagen con docker compose build. La imagen parte de node:24.15.0-bookworm-slim, instala solo las dependencias de producción y ejecuta la aplicación con un usuario sin privilegios (node).
3. Crear la base: docker compose run --rm app npm run db:migrate.
4. Cargar el contenido. Para una instalación real: docker compose run --rm app npm run seed:catalog y luego docker compose run --rm app npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org". Para la demostración, en cambio: docker compose run --rm -e DEMO_ADMIN_PASSWORD -e DEMO_EVALUATOR_PASSWORD -e DEMO_CONSULTANT_PASSWORD app npm run seed:demo, con esas variables definidas antes en la terminal. Se pasan con -e porque Compose no envía al contenedor todas las variables del .env.
5. Iniciar con docker compose up -d. Con docker compose ps se ve el estado, que pasa a «healthy» cuando la aplicación responde en /health.

Los datos se guardan en el volumen iso_data, montado en /app/data, y son independientes de la carpeta data de la instalación local. docker compose down detiene el servicio sin borrar los datos; docker compose down -v sí borra el volumen. Las migraciones y cargas se hacen con el servicio detenido (docker compose stop), porque comparten el bloqueo de instalación con el servidor. Para ver los registros se usa docker compose logs --tail=100 app.

Prueba registrada el 13-dic-2026 con Docker 29.8.1 en Windows 11: la imagen (241 MB) se construyó en 34 s; la migración y la demostración se cargaron dentro del contenedor; el estado llegó a «healthy» en menos de 10 s; se inició sesión como docente@iso-guia.local y se emitió un reporte PDF de 71 KB desde el navegador. Después de docker compose down y up, la base conservaba 3 usuarios, 4 evaluaciones y el reporte emitido. El detalle está en evidencias/prueba_instalacion.md.

## Publicación en un servidor

La aplicación se puede publicar en cualquier servidor o plataforma que ejecute contenedores Docker y ofrezca almacenamiento persistente montado en /app/data. Sin ese almacenamiento, la base SQLite y las evidencias se perderían en cada reinicio, por eso no sirven los planes gratuitos con disco temporal.

1. Crear el servicio a partir del repositorio de GitHub, usando el Dockerfile de la raíz.
2. Montar un disco persistente en /app/data.
3. Definir las variables: NODE_ENV=production, un SESSION_SECRET nuevo (no el de desarrollo), APP_BASE_URL con la dirección pública https, COOKIE_SECURE=true y TRUST_PROXY=1 si la plataforma pone un proxy delante.
4. Ejecutar una vez npm run db:migrate y npm run seed:catalog desde la consola de la plataforma, crear el administrador y reiniciar el servicio.
5. Comprobar /health y el inicio de sesión, y anotar la dirección pública en el README.

La cuenta en la plataforma de publicación debe crearla el equipo; esta versión no incluye un despliegue público.

## Cómo está construida y cómo ampliarla

El código está organizado en capas. Las vistas solo muestran datos y nunca consultan la base directamente. Las rutas validan lo que llega y llaman a los servicios. Los servicios aplican los permisos, el cálculo, las transacciones y las copias de cada evaluación. Por último, la capa de datos ejecuta SQL con parámetros y las migraciones. El cálculo del cumplimiento está en src/services/compliance.mjs y no depende de nada más, lo que facilita probarlo.

![Arquitectura implementada.](diagramas/arquitectura.png)

Para agregar normas, perfiles o ítems no hace falta programar: se hace desde Administración, o editando seed/catalog.json y ejecutando npm run seed:catalog (lo que ya existe se conserva). Solo si se quisiera una fórmula de cálculo distinta habría que modificar el código y volver a validarlo.

La migración inicial crea el esquema versión 1, con sus claves, índices, restricciones y triggers. Si en el futuro se cambia la base, se debe agregar una migración nueva, y no modificar la que ya se aplicó en instalaciones reales.

## Sesiones, permisos y archivos

Cada usuario tiene un rol general (administrador, evaluador o consultor) y una lista de ámbitos asignados. Un consultor no puede escribir respuestas aunque modifique la dirección o el formulario. Al terminar operaciones largas, como subir un archivo, el sistema vuelve a comprobar que el usuario sigue activo y con permiso. Desactivar un usuario o cambiar su contraseña corta su acceso.

Las sesiones se guardan en SQLite: se cierran tras 30 minutos sin actividad y duran como máximo 8 horas. Un registro de sesiones revocadas evita que una petición tardía reviva una sesión cerrada. Si se cambia SESSION_SECRET, todas las sesiones abiertas dejan de valer.

Las contraseñas se protegen con scrypt (N=131072, r=8, p=1), que usa bastante memoria a propósito para dificultar los ataques. Por eso la aplicación calcula como máximo dos a la vez y deja ocho en espera, y conviene que el servidor tenga memoria suficiente para eso.

Cada respuesta admite hasta cinco evidencias de hasta 10 MiB. El sistema valida el contenido real y la extensión del archivo, lo guarda primero como temporal y solo lo confirma cuando la base registró sus datos; si algo falla en medio, deshace el paso. Al arrancar, limpia los temporales abandonados y aparta los archivos sin registro para revisarlos (cuentan en la cuota). Retirar una evidencia no borra el archivo físico; para una operación de largo plazo habría que definir una política de retención.

## Respaldo, restauración y bloqueo

Para respaldar, primero se detiene la aplicación y luego se ejecuta npm run backup -- --output RUTA, con una ruta fuera de la carpeta de datos. El comando copia la base, las evidencias, los reportes y los registros, y crea un manifiesto con el tamaño y la huella SHA-256 de cada archivo. El respaldo puede contener evidencias privadas, así que debe guardarse en un lugar protegido.

Para restaurar se usa npm run restore -- --input RESPALDO --target CARPETA_VACÍA. El comando nunca sobrescribe una instalación con datos: valida las huellas y la integridad, y limpia las sesiones de la copia. Después de verificar la copia restaurada, se cambia DATA_DIR para apuntar a ella.

Probamos este procedimiento el 13-dic-2026: el respaldo (5 archivos, 476 KB) se restauró con los mismos datos en todas las tablas, y se rechazaron tanto la restauración sobre una carpeta con datos como una copia alterada (evidencias/prueba_instalacion.md).

Los comandos de mantenimiento (backup, restore, migrate, seed, unlock y setup) muestran los errores esperados en una sola línea, por ejemplo «Error: Destino debe estar vacío». Con DEBUG=1 muestran el detalle técnico completo.

Mientras la aplicación o un comando de mantenimiento trabajan, existe una marca de bloqueo (.installation.lock) que impide que dos procesos usen los mismos datos a la vez. Si el proceso se cierra de golpe, la marca puede quedar. En ese caso:

1. Detener todos los procesos o contenedores que usen esa carpeta de datos y comprobar que el proceso indicado en owner.json terminó.
2. Esperar más de 15 segundos.
3. Ejecutar npm run maintenance:unlock -- --confirm-service-stopped --token TOKEN, con el token que figura en owner.json.

Si no se puede verificar el proceso desde ese equipo, el comando se niega a continuar por seguridad. Nunca se debe borrar la carpeta de datos completa para quitar la marca. Una restauración fallida deja una marca de incompleta y hay que revisarla antes de arrancar.

## Pruebas y generación de documentos

| Comando | Qué hace |
| --- | --- |
| npm test | Ejecuta las 40 pruebas automatizadas |
| npm run test:e2e | Recorre la aplicación en el navegador (5 recorridos) |
| npm run test:installer:windows | Instala el ZIP de Windows en una carpeta de prueba y aplica sus 10 comprobaciones (solo en Windows) |
| npm run test:performance | Mide tiempos de carga con datos sintéticos |
| npm run verify:content | Comprueba las 14 partes, los ítems por norma y los 13 mínimos del Perfil Básico, e informa si las 67 tareas ya se cotejaron con el texto oficial |
| npm run verify:links | Consulta las fuentes oficiales y registra la fecha y el resultado |
| npm run docs:build | Genera los diagramas, los PDF y la presentación (requiere las tipografías y un navegador) |
| npm run check:artifacts | Revisa que los entregables estén completos |

Con la aplicación de demostración en marcha, npm run export:example genera el reporte de ejemplo usando la propia aplicación y npm run capture toma las capturas de pantalla. Las pruebas trabajan en carpetas temporales, así que no tocan los datos reales. Antes de entregar conviene revisar a simple vista las páginas y las diapositivas generadas.

## Mensajes de error frecuentes

| Mensaje | Qué significa y qué hacer |
| --- | --- |
| INSTALLATION_BUSY | Otro proceso está usando la instalación. Detenerlo en lugar de quitar su marca |
| ORIGIN_INVALID | Se entró por una dirección distinta de APP_BASE_URL. Usar la misma dirección |
| VERSION_CONFLICT | Otra persona cambió la evaluación. Recargar y revisar antes de volver a guardar |
| STORAGE_LIMIT | Se agotó la cuota o la reserva de disco. Ampliar el almacenamiento sin borrar historial |
| EVIDENCE_UNAVAILABLE | Falta un archivo o su huella no coincide. Recuperarlo desde un respaldo |
| No existe dockerDesktopLinuxEngine | Docker Desktop no está iniciado. Abrirlo y comprobar que use contenedores Linux |
