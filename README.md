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

## Instalación rápida

Requisitos: Node.js 22.13 o superior (probado con 22.16 y 24.15) y npm.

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

Abrir **http://localhost:3000**.

| Usuario de prueba | Rol | Contraseña |
| --- | --- | --- |
| docente@iso-guia.local | Administrador | Demo-segura-29110! |
| evaluador@iso-guia.local | Evaluador | Demo-segura-29110! |
| consultor@iso-guia.local | Consultor | Demo-segura-29110! |

Además de dos ámbitos ficticios, `seed:demo` carga la autoevaluación del propio proyecto del Grupo 3 frente al Perfil Básico: la evaluación #3 (antes, cerrada, 41,04 %) y su corrección #4 (después, 67,16 %). Se comparan en **Organizaciones y proyectos → Historial → Comparar**. El detalle está en la sección «Autoevaluación del propio proyecto» de [docs/informe_tecnico.md](docs/informe_tecnico.md).

Para una instalación limpia sin datos de demostración, usar `npm run seed:catalog` y `npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org"` en lugar de `seed:demo`. El procedimiento completo (Docker Compose, variables de entorno, respaldo y restauración) está en [docs/manual_tecnico.md](docs/manual_tecnico.md).

## Guía de uso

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
npm test               # 33 pruebas unitarias y de integración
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
