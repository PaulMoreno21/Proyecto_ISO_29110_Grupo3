# ISO-Guía 29110

Aplicación web que funciona como biblioteca digital de la familia ISO/IEC 29110 y como herramienta de autoevaluación para entidades muy pequeñas (VSE). Proyecto final del Parcial 2 de Aseguramiento de la Calidad del Software, ESPE.

| Módulo | Qué hace |
| --- | --- |
| M1 Biblioteca | Índice de las 14 partes agrupadas por tipo, buscador por palabra clave y mapa navegable de la familia |
| M2 Ficha | Código, edición, propósito, introducción propia, audiencia, perfiles y normas vinculadas |
| M3 Acceso | Botón «Descargar o consultar norma» con enlace oficial y tipo de acceso (gratuito, de pago o institucional) |
| M4 Lista de verificación | Cumple / Parcial / No cumple / No aplica, con responsable, fecha, observación, acción de mejora y evidencias |
| M5 Tablero | Porcentaje de cumplimiento, estado de aplicación, gráficos y brechas por norma y por proceso |
| M6 Reportes | Exportación a PDF y CSV con fecha y responsable |
| M7 Administración | CRUD de familias, normas, apartados, ítems, usuarios y ámbitos; roles administrador, evaluador y consultor |

**Tecnología:** Node.js, Express, plantillas EJS y SQLite integrado (`node:sqlite`). No requiere un servidor de base de datos aparte.

## Instalador para Windows (sin Docker ni Node.js preinstalado)

Descargar o copiar [ISO-Guia-29110-Windows-x64.zip](entregables/ISO-Guia-29110-Windows-x64.zip), **extraer todo** y ejecutar `Instalar.cmd`. El paquete incluye Node.js y las dependencias, crea los datos de demostración y agrega accesos para **Iniciar** y **Detener ISO-Guia 29110**. No requiere internet durante la instalación ni permisos de administrador; requiere Windows 10/11 x64, navegador y 5 GiB libres. Es un paquete ZIP con instalación asistida, no un MSI/EXE firmado.

La aplicación abre la dirección local que configura el instalador. Se intenta el puerto 3000 y se selecciona otro automáticamente si está ocupado o reservado por Windows; el acceso Iniciar abre la dirección correcta. Los datos se conservan en `%LOCALAPPDATA%\ISO-Guia-29110\datos`, independientes de los del repositorio y de Docker. La cuenta docente inicial es `docente@iso-guia.local` / `Demo-segura-29110!`. Detener con el acceso correspondiente antes de actualizar; una reinstalación conserva configuración y datos y genera un respaldo previo.

Instrucciones, recuperación y reconstrucción: [docs/instalador_windows.md](docs/instalador_windows.md). Para generar el paquete desde el código fuente: `npm run installer:windows`.

## Instalación rápida

Requisitos: Node.js 22.13 o superior (probado con 22.16 y 24.15) y npm. Tres comandos:

```powershell
npm ci --ignore-scripts
npm run setup
npm start
```

Durante el desarrollo, `npm run dev` inicia el servidor en modo de vigilancia y lo reinicia al guardar cambios en el código. Deténlo con `Ctrl+C`.

`npm run setup` crea `.env` desde `.env.example`, genera un `SESSION_SECRET` aleatorio, define las contraseñas de las cuentas de demostración, detecta un navegador para las pruebas (Edge, Chrome o Brave), instala el esquema y carga la demostración. Se puede repetir sin duplicar datos y no cambia un `.env` ya configurado. Con `npm run setup -- --sin-demo` se carga solo el catálogo.

El 13-dic-2026 se probó desde una copia vacía del repositorio: `npm ci` tardó 36 s y `npm run setup` 10 s (detalle en [evidencias/prueba_instalacion.md](evidencias/prueba_instalacion.md)).

<details>
<summary>Instalación paso a paso (sin <code>setup</code>)</summary>

```powershell
npm ci --ignore-scripts
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Pegar el valor generado en `SESSION_SECRET` dentro de `.env` y definir las contraseñas de las cuentas de demostración:

```dotenv
DEMO_ADMIN_PASSWORD=Demo-segura-29110!
DEMO_EVALUATOR_PASSWORD=Demo-segura-29110!
DEMO_CONSULTANT_PASSWORD=Demo-segura-29110!
```

```powershell
npm run db:migrate
npm run seed:demo
npm start
```

</details>

Abrir **http://localhost:3000**.

Usar la misma dirección configurada en `APP_BASE_URL`: `localhost` y `127.0.0.1` son orígenes distintos para el navegador. Con `APP_BASE_URL=http://localhost:3000`, entrar por `http://localhost:3000/login`; entrar por `127.0.0.1` provoca `ORIGIN_INVALID` al enviar el formulario. Si se cambia el dominio o puerto, actualizar `APP_BASE_URL` y reiniciar la aplicación (en Docker, recrear el servicio con `docker compose up -d`).

| Usuario de prueba | Rol | Contraseña |
| --- | --- | --- |
| docente@iso-guia.local | Administrador | Demo-segura-29110! |
| evaluador@iso-guia.local | Evaluador | Demo-segura-29110! |
| consultor@iso-guia.local | Consultor | Demo-segura-29110! |

Además de dos ámbitos ficticios, `seed:demo` carga la autoevaluación del propio proyecto del Grupo 3 frente al Perfil Básico: la evaluación #3 (antes, cerrada, 41,04 %) y su corrección #4 (después, 67,16 %). Se comparan en **Organizaciones y proyectos → Historial → Comparar**. El detalle está en la sección «Autoevaluación del propio proyecto» de [docs/informe_tecnico.md](docs/informe_tecnico.md).

Para una instalación limpia sin datos de demostración, usar `npm run seed:catalog` y `npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org"` en lugar de `seed:demo`. El procedimiento completo (Docker Compose, variables de entorno, respaldo y restauración) está en [docs/manual_tecnico.md](docs/manual_tecnico.md).

## Instalación con Docker Compose

Requisitos: Docker Desktop iniciado, motor de contenedores Linux disponible y Docker Compose. Ejecutar los comandos desde la raíz del proyecto. Si la aplicación local usa el puerto 3000, detenerla primero con **Ctrl+C**.

**Preparación:** usar el archivo `.env` configurado en la instalación rápida, con `SESSION_SECRET` generado y `APP_BASE_URL=http://localhost:3000`. Si ya existe, conservarlo; no sobrescribirlo al repetir la instalación.

```powershell
docker compose config --quiet
docker compose build
docker compose stop
docker compose run --rm app npm run db:migrate
```

Para cargar las cuentas y evaluaciones de demostración:

```powershell
$env:DEMO_ADMIN_PASSWORD = 'Demo-segura-29110!'
$env:DEMO_EVALUATOR_PASSWORD = 'Demo-segura-29110!'
$env:DEMO_CONSULTANT_PASSWORD = 'Demo-segura-29110!'
docker compose run --rm -e DEMO_ADMIN_PASSWORD -e DEMO_EVALUATOR_PASSWORD -e DEMO_CONSULTANT_PASSWORD app npm run seed:demo
docker compose up -d
docker compose ps
```

Abrir **http://localhost:3000** con las cuentas de la tabla anterior. Las contraseñas indicadas son públicas y exclusivas de demostración. Se pasan con `-e` porque Compose no transmite automáticamente todas las variables de `.env` al contenedor.

Para una instalación sin demostración, sustituir la carga `seed:demo` por:

```powershell
docker compose run --rm app npm run seed:catalog
docker compose run --rm app npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org"
docker compose up -d
```

El comando de creación solicita la contraseña en la terminal y requiere que todavía no exista un administrador activo.

**Operación:**

```powershell
docker compose logs --tail=100 app  # Ver registros
docker compose stop               # Detener antes de migraciones o cargas
docker compose up -d              # Iniciar nuevamente
docker compose down               # Retirar contenedor y red, conservando el volumen
```

SQLite funciona dentro del contenedor de la aplicación, sin otro servicio de base de datos. El volumen persistente `iso_data` se monta en `/app/data` y conserva la base y las evidencias. Estos datos son independientes de la carpeta `data` utilizada por la instalación local. No utilizar `docker compose down -v` si se desean conservar: esa opción elimina el volumen.

Si aparece `INSTALLATION_BUSY`, comprobar que el servicio esté detenido antes del mantenimiento. Si quedó una marca tras un cierre inesperado, seguir la recuperación segura del [manual técnico](docs/manual_tecnico.md#respaldo-restauración-y-bloqueo). Si Docker informa que no existe `dockerDesktopLinuxEngine`, iniciar Docker Desktop y comprobar que el motor Linux esté disponible.

Este procedimiento se probó el 13-dic-2026 con Docker 29.8.1: la imagen (241 MB) se construyó en 34 s, el contenedor quedó en estado «healthy», se inició sesión y se emitió un reporte PDF desde el navegador, y los datos se conservaron después de `docker compose down` y `docker compose up -d`. El registro está en [evidencias/prueba_instalacion.md](evidencias/prueba_instalacion.md).

## Guía de uso

Las listas extensas tienen paginación con Anterior, Siguiente y números de página. Cambiar el ámbito conserva la pantalla, los filtros y la página actual; las evaluaciones muestran 15 ítems por página y los cálculos y exportaciones siguen incluyendo todos los ítems.

1. Iniciar sesión y seleccionar una organización o proyecto en **Organizaciones y proyectos**.
2. Buscar una norma en **Biblioteca** o **Mapa** y abrir su ficha.
3. Pulsar **Crear nueva evaluación** (o **Abrir última evaluación**) y marcar cada ítem como C, P, NC o NA. La respuesta se guarda al instante; NA exige justificación.
4. Abrir el detalle del ítem para registrar observación, acción de mejora y evidencias (archivo PDF/PNG/JPEG/texto de hasta 10 MiB, o enlace).
5. Consultar el **Tablero** y las brechas, exportar a PDF/CSV y cerrar la evaluación. Para registrar mejoras, **Crear corrección** genera una nueva versión vinculada y el **Historial** permite comparar ambas.

El manual completo con capturas está en [docs/manual_usuario.md](docs/manual_usuario.md).

## Cálculo del estado de aplicación

```
Cumplimiento (%) = 100 × (C + 0,5 × P) / (T − NA)
```

| Rango | Estado |
| --- | --- |
| Sin ítems respondidos | No iniciado |
| 1 % a 39 % | En inicio |
| 40 % a 79 % | En progreso |
| 80 % a 99 % | Casi conforme |
| 100 % con evidencia en cada ítem C | Conforme |

T incluye los ítems sin responder. Si todos los ítems son NA el estado es «No aplica»; si se alcanza 100 % pero falta evidencia en algún ítem C, el estado es «Pendiente de evidencias». La clasificación se hace con conteos enteros antes de redondear, para que un 79,996 % no aparezca como «Casi conforme».

## Pruebas

```powershell
npm test               # 44 pruebas unitarias y de integración
npm run test:e2e       # recorridos en navegador (Playwright)
npm run test:performance
```

Las pruebas usan datos temporales y no modifican la base de la aplicación. Resultados y defectos corregidos: [docs/informe_pruebas.md](docs/informe_pruebas.md).

## Estructura del repositorio

| Carpeta | Contenido |
| --- | --- |
| `src/views`, `src/public` | Capa de presentación (EJS, CSS, JavaScript del navegador) |
| `src/http` | Rutas, validación, sesiones y seguridad |
| `src/services` | Lógica de negocio: cálculo, evaluaciones, evidencias, reportes |
| `src/repositories`, `src/data` | Acceso a datos y migraciones SQLite |
| `seed` | Contenido editable de normas y listas (JSON) |
| `tests` | Pruebas automatizadas |
| `scripts` | Migración, carga, respaldo, generación de entregables |
| `docs` | Informe técnico, manuales, informe de pruebas, diagramas y capturas |
| `evidencias` | Productos de trabajo del Perfil Básico (GP/IS) del propio proyecto |
| `entregables` | PDF, PPTX, CSV y ZIP para la entrega |

## Derechos de autor

Las normas ISO/IEC están protegidas por derechos de autor. El sistema no almacena ni redistribuye sus documentos: cada ficha enlaza a la página oficial de ISO o a la fuente gratuita correspondiente, e indica el tipo de acceso. Las introducciones y los ítems de verificación son redacción propia del equipo, con cita de la fuente.

## Uso de inteligencia artificial

El equipo utilizó asistentes de IA en partes del análisis, la programación y la redacción. El detalle está en [docs/declaracion_ia.md](docs/declaracion_ia.md).
