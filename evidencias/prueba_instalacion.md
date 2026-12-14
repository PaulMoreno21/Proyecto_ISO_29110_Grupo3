# Prueba de instalación, respaldo y contenedor (13-dic-2026)

Producto de IS.5 (integración y pruebas) y GP.2 (respaldo). Registra una instalación desde cero, un respaldo con su restauración y la ejecución en Docker, con los resultados tal como los mostraron los comandos.

## Entorno

| Elemento | Valor |
| --- | --- |
| Equipo | Windows 11 Pro, Intel Core i7-11390H |
| Node.js / npm | 22.16.0 / 10.9.2 |
| Docker | 29.8.1 (Docker Desktop) |
| Navegador de pruebas | Microsoft Edge (modo headless, Playwright) |
| Código probado | Clon de GitHub en el commit c5e983f, en una carpeta temporal vacía |
| Ejecución | Asistida por IA (ver docs/declaracion_ia.md); revisión del equipo en la tabla final |

## 1. Instalación desde un clon vacío (procedimiento del README)

| Paso | Resultado | Tiempo |
| --- | --- | --- |
| git clone | Correcto | 4 s |
| npm ci --ignore-scripts | Correcto, sin advertencias de motor | 34 s |
| .env desde .env.example | Secreto aleatorio y contraseñas de demostración | — |
| npm run db:migrate | «Esquema 1 instalado.» | 1 s |
| npm run seed:demo | 3 usuarios, 2 ámbitos ficticios y la autoevaluación del Grupo 3 (evaluaciones #3 y #4) | 9 s |
| npm test | 33 pruebas, 33 aprobadas, 0 fallidas | 28 s |
| npx playwright test | 2 recorridos aprobados | 23 s |
| npm run verify:content | 14 partes y 132 ítems; termina con el aviso esperado de verificación pendiente del texto completo del Básico 2011 | 1 s |
| npm audit | 0 vulnerabilidades | 4 s |

## 2. Instalación con el nuevo comando setup

Copia de los archivos del repositorio sin .env ni carpeta data.

| Paso | Resultado | Tiempo |
| --- | --- | --- |
| npm ci --ignore-scripts | Correcto | 36 s |
| npm run setup (primera vez) | Creó .env, generó SESSION_SECRET, completó las contraseñas DEMO_*, desactivó la ruta de Brave (no instalado) y detectó Edge; instaló el esquema y cargó la demostración | 10 s |
| npm run setup (segunda vez) | «.env existente conservado.»; no duplicó usuarios ni evaluaciones; «Autoevaluación del Grupo 3 ya estaba cargada.» | — |

Antes: 7 comandos y editar .env a mano (copiar el archivo, generar el secreto, pegarlo y escribir tres contraseñas). Después: 3 comandos (npm ci, npm run setup, npm start) y ninguna edición manual.

## 3. Respaldo y restauración

| Tabla | Antes del respaldo | Después de restaurar |
| --- | --- | --- |
| users | 3 | 3 |
| scopes | 3 | 3 |
| evaluations | 4 | 4 |
| responses | 152 | 152 |
| evidence | 61 | 61 |
| files | 4 | 4 |
| items | 132 | 132 |

| Caso | Comando | Resultado |
| --- | --- | --- |
| Respaldo | npm run backup -- --output respaldo-2026-12-13 | Código 0 en 1 s; 5 archivos (base de 471 040 bytes y 4 evidencias) con huella SHA-256; 476 KB |
| Restauración en carpeta vacía | npm run restore -- --input respaldo-2026-12-13 --target data-restaurada | «{ restored: true, files: 5 }»; PRAGMA integrity_check: ok |
| Arranque con datos restaurados | node src/server.mjs con DATA_DIR=data-restaurada | /health respondió {"status":"ok"} |
| Restaurar sobre una carpeta con datos | mismo comando sobre data-restaurada | Rechazado: «Error: Destino debe estar vacío» (código 1) |
| Restaurar una copia alterada (1 byte cambiado en la base) | restore sobre respaldo-alterado | Rechazado: «Error: Respaldo incompleto o corrupto» (código 1) |

Al detener el servidor de prueba de forma forzada quedó la marca de bloqueo de la instalación. Se retiró con node scripts/unlock.mjs --confirm-service-stopped --token (token de owner.json), que respondió «Marca abandonada retirada.», como indica el manual técnico.

## 4. Docker

| Paso | Resultado |
| --- | --- |
| docker compose build | Imagen de 241 MB en 34 s |
| docker compose run --rm app node scripts/migrate.mjs | «Esquema 1 instalado.» |
| docker compose run --rm -e DEMO_…_PASSWORD app node scripts/seed.mjs demo | Demostración y autoevaluación cargadas |
| docker compose up -d | Estado «healthy»; /health respondió {"status":"ok"} |
| Usuario del proceso | uid=1000(node), sin privilegios de administrador |
| Uso desde el navegador | Inicio de sesión como docente@iso-guia.local y emisión de un reporte PDF de la evaluación #4 (71 129 bytes) |
| docker compose down y up de nuevo | Volumen conservado: 3 usuarios, 4 evaluaciones y 1 reporte emitido |
| Limpieza | docker compose down -v --rmi local eliminó contenedor, volumen e imagen de prueba |

## Hallazgos

| Hallazgo | Registro |
| --- | --- |
| Los comandos de mantenimiento mostraban la traza interna de Node.js ante errores esperados (por ejemplo, destino no vacío) | DEF-14, cerrado |
| .env.example traía fija la ruta de Brave; en un equipo sin Brave los recorridos de navegador fallaban hasta editarla | DEF-15, cerrado |
| El mensaje de arranque dentro del contenedor mostraba solo la dirección interna (127.0.0.1:3000) y no el puerto publicado | Mensaje ampliado con APP_BASE_URL |

## Revisión del equipo

| Revisado por | Rol | Fecha | Observaciones |
| --- | --- | --- | --- |
| [Nombre] | PR, Programador | [fecha] | |
| [Nombre] | GP, Gestor del proyecto | [fecha] | |
