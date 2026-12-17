# ISO-Guía 29110: informe técnico

## Propósito y alcance

Este informe describe la arquitectura, las reglas y la operación de la versión actual de ISO-Guía 29110. La aplicación presenta las catorce partes incluidas en la guía académica, permite consultar sus fuentes oficiales y registra evaluaciones o revisiones por organización/proyecto. No almacena copias de las normas.

## Tecnologías y arquitectura

La aplicación utiliza Node.js 22.13 o superior, Express 5, EJS y SQLite. Separa responsabilidades entre rutas HTTP, servicios de negocio, repositorios, datos/migraciones, vistas y archivos públicos. El navegador utiliza JavaScript para guardado asíncrono, interacción y gráficos. PDFKit genera reportes; Playwright ejecuta pruebas E2E; el paquete de Windows usa Node.js integrado. `package-lock.json` fija las dependencias.

SQLite conserva el catálogo, las identidades, ámbitos, membresías, evaluaciones, revisiones, sesiones y reportes. `DATA_DIR` aloja la base y los archivos asociados. Un bloqueo exclusivo evita escrituras concurrentes de la aplicación y tareas de mantenimiento. Las migraciones llegan al esquema 4.

## Catálogo, listas y reglas

El catálogo relaciona familia, perfil, norma, apartado, ítem y fuente. Las cuatro guías de perfil son evaluables. El Perfil Básico comprende 67 tareas GP/IS; los 13 mínimos de la Tabla 7 se integran en tareas equivalentes. Entrada, Intermedio y Avanzado tienen cinco ítems académicos por guía, que no se presentan como listas oficiales exhaustivas. Las diez partes informativas son revisables, con cinco puntos cada una.

Las evaluaciones usan C, P, NC y NA, con observaciones y hasta cinco evidencias por ítem. El porcentaje sigue `100 × (C + 0,5 × P) / (T − NA)`. Las revisiones informativas usan Revisado/Pendiente y registran usuario y momento; no afectan el puntaje, las brechas ni la comparación. El tablero muestra ambos avances por separado.

En evaluaciones nuevas del Perfil Básico, GP.1 antecede a IS.1; GP.2 y GP.3 son seguimiento paralelo que no bloquea el flujo IS; IS.1–IS.6 siguen la secuencia; GP.4 depende de IS.6. Las respuestas históricas importadas de la autoevaluación del grupo conservan el modo histórico para preservar su resultado original.

## Seguridad, persistencia y operación

Las contraseñas se protegen con scrypt y una sal por usuario. Las sesiones se renuevan al autenticar y tienen límites de inactividad y duración. Las rutas que modifican datos validan origen, CSRF, rol y ámbito. El consultor consulta/exporta; el evaluador modifica ámbitos asignados; el administrador gestiona contenido y accesos.

Los archivos se validan por tamaño, extensión y contenido, se guardan con nombres aleatorios y se asocian a una huella SHA-256. Los reportes emitidos conservan una copia del resultado y su huella. El respaldo incluye base, evidencias y reportes con manifiesto; la restauración valida integridad y requiere un destino vacío.

El sistema puede ejecutarse desde el código fuente con Node.js, en Docker Compose con almacenamiento persistente, o mediante `entregables/ISO-Guia-29110-Windows-x64.zip`. El instalador permite operación sin instalar Node.js, preserva datos al reinstalar y selecciona otro puerto si el configurado está ocupado. No hay despliegue público en esta entrega.

## Verificación

Resultados actuales de las pruebas: 44/44 pruebas de unidad e integración, 5/5 recorridos E2E y 10/10 comprobaciones del paquete Windows aprobados. La cobertura es 98,06 % de líneas, 76,01 % de ramas y 84,24 % de funciones. La meta interna de cobertura de ramas es 80 % y sigue pendiente. El servicio de cálculo de cumplimiento alcanza 100 % de ramas.

El ensayo de rendimiento disponible es anterior a la ejecución actual; la lista paginada de 300 ítems registró un máximo inferior a dos segundos en ese ensayo. La instalación automatizada del paquete se realizó en el entorno Windows de desarrollo y falta repetirla en otro equipo.

## Estructura principal

| Ruta | Responsabilidad |
| --- | --- |
| `src/http/` | Aplicación, sesiones, middleware, validación y rutas |
| `src/services/` | Reglas de evaluación, revisión, secuencia, reportes y respaldo |
| `src/repositories/` | Consultas parametrizadas |
| `src/data/` | Conexión, bloqueos y migraciones |
| `src/views/`, `src/public/` | Vistas, estilos y comportamiento del navegador |
| `seed/` | Catálogo, demostración y autoevaluación importada |
| `tests/` | Pruebas de unidad, integración, E2E e instalador |

## Límites

Los tres perfiles distintos del Básico contienen listas académicas resumidas, no reproducción exhaustiva de guías oficiales. La aplicación ayuda a consultar, revisar y autoevaluar prácticas; no emite certificaciones. Las pruebas automatizadas no sustituyen la aceptación del cliente ni una instalación independiente.

## Archivos relacionados

- Fuente TeX: `docs/informe_tecnico.tex`.
- PDF entregable: `entregables/informe_tecnico.pdf`.
- Informe integral: `docs/informe_proyecto.tex` y `entregables/informe_proyecto.pdf`.
- Trazabilidad: `docs/01_matriz_trazabilidad.md`.
- Manual técnico: `docs/manual_tecnico.md`.
