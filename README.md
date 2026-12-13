# ISO-Guía 29110

Aplicación web de biblioteca y autoevaluación para organizaciones y proyectos independientes. Implementa M1–M7 con Express/EJS, Node.js 24 y SQLite integrado: no requiere un servidor SQLite separado. El catálogo se amplía desde administración, sin recompilar ni cambiar código.

## Inicio local reproducible

Requisitos: Node.js **24.15.0** o posterior de la rama 24, npm y al menos 5 GiB disponibles para datos y operación de demostración. En PowerShell:

```powershell
npm ci --ignore-scripts
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copiar el valor generado a `SESSION_SECRET` en `.env`. Este archivo queda fuera de Git. Ajustar `APP_BASE_URL` si se cambia puerto/dominio; origen y CSRF se validan en el servidor. Las variables exportadas del proceso prevalecen sobre `.env` y las rutas relativas de configuración se resuelven desde la raíz del proyecto.

```powershell
npm run db:migrate
npm run seed:catalog
npm run admin:create -- --name "Administrador" --email "admin@example.org"
npm start
```

El comando de administrador solicita contraseña oculta, de 12–128 caracteres. Solo funciona si no existe administrador activo. Para automatización admite `BOOTSTRAP_ADMIN_PASSWORD`; no usar contraseñas en argumentos ni guardar secretos en archivos compartidos. Abrir **http://localhost:3000**. Los comandos de mantenimiento se ejecutan con la aplicación detenida.

## Demostración y acceso docente

En una instalación separada, definir explícitamente en `.env`:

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

| Cuenta de ejemplo | Rol | Ámbito |
| --- | --- | --- |
| docente@iso-guia.local | Administrador | Todos |
| evaluador@iso-guia.local | Evaluador | Dos ámbitos ficticios |
| consultor@iso-guia.local | Consultor | Andina Software Demo |

Contraseña de las tres cuentas con la configuración anterior: **Demo-segura-29110!**. Son credenciales públicas de demostración: no cargar este conjunto en una instalación con información real. La aplicación no crea estas cuentas al arrancar. Las contraseñas se guardan como hash scrypt con sal individual, nunca en texto claro en SQLite.

## Docker Compose

SQLite es un archivo dentro del volumen `iso_data`; el contenedor ejecuta Node.js. No se agrega un contenedor de base de datos.

```powershell
docker compose build
docker compose run --rm app npm run db:migrate
docker compose run --rm app npm run seed:catalog
docker compose run --rm app npm run admin:create -- --name "Administrador" --email "admin@example.org"
docker compose up -d
docker compose ps
```

El bootstrap necesita terminal interactiva para contraseña. Puede utilizarse `docker compose run --rm -e BOOTSTRAP_ADMIN_PASSWORD app ...` cuando la variable ya esté exportada en la terminal. Para demo, pasar con `-e` las tres variables DEMO al comando `npm run seed:demo`. Compose utiliza `.env` para interpolación; no transmite variables que no figuren en environment o `-e`.

Antes de mantenimiento: `docker compose stop`. Para ejecutar backup sobre el volumen, montar también un destino fuera de `/app/data`, por ejemplo `docker compose run --rm -v "${PWD}/backups:/backups" app npm run backup -- --output /backups/ensayo-01`. La aplicación no admite dos escritores o dos réplicas sobre el mismo volumen. La configuración Compose fue validada; la construcción/arranque del contenedor permanece pendiente porque Docker Desktop no expone el motor Linux en el entorno de desarrollo. La imagen declarada es `node:24.15.0-bookworm-slim`; verificar su descarga al realizar el ensayo de contenedor.

## Uso y reglas

1. Abrir Organizaciones y proyectos y seleccionar un ámbito.
2. Buscar una norma en Biblioteca o Mapa y abrir su ficha.
3. Crear una evaluación o abrir la última. Elegir C, P, NC o NA guarda la respuesta con JavaScript; sin JavaScript usar Guardar. NA exige justificación. Responsable y fecha son obligatorios.
4. Abrir el detalle para observación, acción y evidencias. Máximo cinco referencias por respuesta, 10 MiB por archivo. Se admiten PDF/PNG/JPEG/texto o enlaces HTTP/HTTPS, sin consultar remotamente estos últimos desde el servidor.
5. Consultar tablero y brechas, exportar PDF/CSV, cerrar la evaluación y crear una corrección vinculada cuando proceda. Un cierre no se reabre ni modifica.

Fórmula: `100 × (C + 0.5 × P) / (T − NA)`. T incluye ítems sin respuesta. Estados: Sin ítems, No iniciado, No aplica, En inicio [0,40), En progreso [40,80), Casi conforme [80,100), Conforme al 100 % con referencias para todos los C o Pendiente de evidencias si faltan. Se clasifica por conteos enteros antes de redondear. La existencia de evidencia no acredita su suficiencia ni certificación. El tablero suma conteos de la última evaluación de cada norma dentro de la familia y ámbito seleccionados.

## Pruebas y generación

```powershell
npm test
npm run test:e2e
npm run test:performance
npm run verify:content
npm run verify:links
npm run export:example
npm run capture
npm run docs:build
npm run check:artifacts
```

Las pruebas unitarias/integración y E2E utilizan datos temporales. E2E/capturas/diagramas necesitan Chromium o `PLAYWRIGHT_EXECUTABLE_PATH`; se probó Brave en la ruta de `.env.example`. Si no hay navegador, instalarlo expresamente con `npx playwright install chromium`. `npm ci --ignore-scripts` no descarga navegadores. `capture` y `export:example` requieren el servidor demo activo y sus variables de contraseña. `docs:build` requiere fuentes Times New Roman autorizadas indicadas en `.env`; no se distribuyen fuentes de Windows. Los PDF y PPTX se generan desde los editables de `docs/`, y la exportación de ejemplo desde HTTP real.

## Recuperación y seguridad

```powershell
# Con npm start detenido:
npm run backup -- --output ./backups/ensayo-01
npm run restore -- --input ./backups/ensayo-01 --target ./data-restaurada
```

Los destinos deben estar vacíos y fuera del origen; se verifican manifiesto, huellas e integridad SQLite. Para usar la restauración cambiar DATA_DIR. No copiar una base abierta junto a archivos de evidencia sin detener el servicio. Una marca `.installation.lock` abandonada no se borra automáticamente: seguir el manual técnico y comprobar que todo proceso local/contenedor está detenido. Nunca retirar el bloqueo de un proceso activo.

Sesiones persistentes: 30 minutos de inactividad, límite absoluto de ocho horas, SID regenerado en login y tombstone de revocación para impedir guardados tardíos. Usar HTTPS, COOKIE_SECURE=true y TRUST_PROXY acorde con un proxy controlado en despliegue público. No exponer directamente datos o archivos de `.env`. Cuota predeterminada de evidencias: 2 GiB, reserva de disco: 1 GiB y dos cargas concurrentes. Archivos históricos no se purgan automáticamente.

## Entregables y límites conocidos

Consultar `docs/inventario_entrega.md` y `entregables/README.md`. La matriz `docs/01_matriz_trazabilidad.md` relaciona requisitos/rúbrica con código, pruebas y documentos. `docs/informe_pruebas.md` identifica verificaciones ejecutadas y pendientes.

La carga inicial contiene 14 partes, cuatro perfiles de software y 145 ítems propios/de apoyo: trece mínimos del Básico, 67 entradas provisionales contrastadas con fuente universitaria secundaria y cinco por cada otra parte. **La cobertura exhaustiva de tareas de la edición Básico 2011 sigue pendiente de cotejo del texto íntegro autorizado.** `verify:content` lo informa y falla intencionalmente mientras falte esa verificación. No se presenta una muestra ni la edición 2025 como prueba de completitud de 2011. No se redistribuyen normas protegidas. Las URLs y condiciones se registran con sus límites de comprobación.

El equipo debe completar identidades, roles efectivos, fechas Moodle, participación auténtica en Git, validaciones de cliente, reuniones/firmas reales, prueba en otra máquina y exposición. Los registros que requieren participación son plantillas. No se ha publicado un repositorio remoto ni un despliegue público.

## Organización y mantenimiento

`src/views` y `src/public`: presentación; `src/http`: rutas, validación y seguridad; `src/services`: reglas; `src/repositories` y `src/data`: consultas, migración y SQLite. `seed`: contenido editable; `tests`: pruebas; `scripts`: operación y entregables; `docs` y `evidencias`: fuentes; `entregables`: PDF/PPTX/CSV/ZIP. Node 24.15.0 y npm 11.12.1 fueron utilizados en desarrollo. Versiones exactas y corrección de `image-size` se conservan en package.json/lock. `npm audit` consultado tras instalación: cero vulnerabilidades reportadas en esa consulta, sin constituir garantía permanente.

IA utilizada para análisis, diseño EGM, implementación, pruebas, contenido propio y documentación. Revisiones independientes detectaron defectos corregidos; los humanos deben validar adecuación académica y contenido normativo. Detalle en `docs/declaracion_ia.md`.
