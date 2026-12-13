# Actualización de construcción

Implementación local realizada: M1–M7 con catálogo 14 partes/145 ítems (67 provisionales), 32 pruebas Node, dos recorridos y medición local aprobados. Exportación HTTP, ocho capturas y PDF/PPTX/ZIP generados. Pendientes normativos, Docker/segunda máquina y participación real se conservan.

---

## Registro anterior conservado

# Lectura de la guía y estado inicial

Fecha: 12 de diciembre de 2026.

## Inspección del proyecto

La carpeta contenía únicamente `Guia_Actividad_ISO_29110_ESPE (1).pdf` (283 541 bytes). No existían código, documentación, dependencias, `AGENTS.md` local ni repositorio Git. No se ha inicializado un repositorio ni creado código de producción.

El PDF se leyó completo, incluidas sus doce páginas, diez tablas, requisitos, metodología, rúbrica y referencias. La extracción final utilizó las bibliotecas estándar de Node.js en un directorio temporal: validó la contraseña vacía de lectura del PDF, leyó sus objetos y extrajo el texto y los mapas de caracteres. No alteró el documento original. El reconocimiento de texto de Windows no logró abrir el archivo; por tanto no se utilizó OCR como fuente del levantamiento. Los caracteres decorativos de portada no afectan a los requisitos recuperados.

## Localización de requisitos

| Páginas | Contenido revisado |
| --- | --- |
| 1 | Portada ESPE; tres estudiantes; duración dos semanas; fecha según Moodle. |
| 2 | Índice y estructura de la actividad. |
| 3–4 | Contexto, objetivos, resultados y alcance extensible por familias. |
| 5 | M1–M7; RF-01 a RF-07. |
| 6 | RF-08 a RF-15; RNF-01 a RNF-07; fórmula de cumplimiento. |
| 7 | Tabla de estados, nueve entidades mínimas y derechos de autor. |
| 8 | Acceso oficial, tres capas y primera parte de la Tabla 6. |
| 9 | Resto de partes y primeros mínimos del Perfil Básico. |
| 10 | Resto de mínimos; tres semanas del cronograma; inicio de entregables. |
| 11 | Siete entregables, ocho criterios de rúbrica y presentación. |
| 12 | Declaración de IA, aportes reales y referencias de la guía. |

## Skill y capacidades EGM

Se confirmó la instalación EGM 0.2.0 y la lectura de:

- `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/skills/egm/SKILL.md`.
- `C:/Users/Admin/.codex/plugins/cache/egm/egm/0.2.0/docs/codex.md`.
- Las skills `egm-brainstorm` y `egm-draft`, para distinguir aclaración de alcance y diseño aprobado.
- `resources/execution_instructions.md`, con reglas de artefactos, aislamiento y aprobaciones.

Ruta activa: aclaración inicial de `egm-brainstorm`, por tratarse de un sistema nuevo con decisiones de arquitectura y cálculo abiertas. Hay lectura y escritura de artefactos y ejecución local. La herramienta nativa de agentes permite solicitar `fork_turns: "none"`; la revisión independiente debe comprobar lecturas y resultados al ejecutarse. Aún no se ha lanzado ningún revisor: la skill exige confirmación de preparación antes de hacerlo. No se afirma exclusión verificada de instrucciones de host o memoria por el mero hecho de disponer de contexto nuevo.

## Fuentes externas iniciales

Las comprobaciones siguientes son documentales realizadas por navegación web; no verifican la descarga completa de cada norma.

| Fuente | Observación comprobada | Pendiente |
| --- | --- | --- |
| https://standards.iso.org/ittf/PubliclyAvailableStandards/index.html | El servicio ITTF informa de su cierre y remite a las tiendas oficiales. | Actualizar el procedimiento de verificación de las 14 partes. |
| https://www.iso.org/standard/85337.html | Identifica 1-1:2024 y muestra precio cero. | Registrar ruta real de acceso al texto y restricciones. |
| https://www.iso.org/standard/82668.html | Identifica 5-4:2025 y muestra precio cero. | Registrar ruta real de acceso al texto y restricciones. |

No se ha copiado ni redistribuido una norma. El catálogo final debe conservar código, edición, título, URL, tipo de acceso, fecha, resultado y limitaciones de cada comprobación. Una página visible no demuestra que la descarga esté disponible sin registro.

## Artefactos actuales y siguiente acción

- `docs/01_matriz_trazabilidad.md`: requisitos, módulos, contenido, rúbrica, entregables y verificaciones previstas.
- `docs/02_decisiones_pendientes.md`: opciones tecnológicas y ambigüedades que deben acordarse.
- Este archivo: procedencia del levantamiento y estado verificable.

Todos son documentos iniciales editables. No son el informe técnico final ni evidencia de implementación terminada. El usuario eligió Node.js con SQLite y aprobó Docker Compose y un calendario de tres semanas. Se documentó la propuesta de volúmenes persistentes. Compose v5.7.0 está instalado, pero la consulta al motor Docker falló porque el conducto del servicio no estaba disponible; también se informó acceso denegado a la configuración del usuario. No se ha probado un despliegue ni iniciado Docker Desktop. Quedan por acordar las reglas del cálculo y el diseño. Las pruebas de cálculo, permisos, persistencia, Docker y recorridos están pendientes y no se reportan como ejecutadas.

Uso de IA en esta fase: inspección local, extracción de requisitos, matriz inicial, identificación de ambigüedades y redacción de alternativas. Revisión humana y selección tecnológica pendientes.

Actualización de la comprobación Docker a petición del usuario: Compose v5.7.0 y el cliente Docker 29.9.3 responden. El acceso a los conductos `docker_engine` y `dockerDesktopLinuxEngine` falla con «permission denied», incluso usando una configuración temporal independiente para la segunda ruta. No se lanzó ningún contenedor ni se pudo consultar la versión del servidor. La limitación actual es el acceso desde esta sesión; no se concluye que Docker Engine esté detenido. La tecnología ya fue seleccionada; las reglas del cálculo y el diseño siguen pendientes de acuerdo.

Actualización posterior: el usuario confirmó expresamente el alcance y las reglas de cálculo y autorizó revisión Goldfish. Siete revisores nativos con contexto nuevo completaron la revisión conceptual; el registro de ejecución y sus límites constan en `docs/egm/revision_concepto.md`, los reportes íntegros en `docs/egm/revisiones/` y el brief en `concepts_brief.md`. Resultado deduplicado: 0 Blocker conceptuales, 11 Major y 3 Nit. No hay código, pruebas del sistema ni aprobación del diseño. Se preservaron las entradas exactas de revisión y su manifiesto SHA-256 antes de corregir rótulos y aclarar abreviaturas; esas correcciones no alteran el cálculo aprobado.


## Resoluci?n Goldfish e inicio de construcci?n

El usuario respondi? ?acepto todas?: se aplicaron las 22 propuestas del informe de resoluci?n (12 Major y 10 Nit). Se conservan decisiones A, f?rmula, tecnolog?a y alcance. Revisi?n completa terminada; implementaci?n, pruebas y entregables autorizados. No se atribuyen resultados de pruebas a la aprobaci?n del dise?o.


## Seguimiento de verificación final

Se registraron 32 pruebas Node y dos recorridos Playwright aprobados tras correcciones. Ensayo local bajo dos segundos en todas las cargas (50 ficha/50 lista, cinco sesiones). El catálogo contiene 145 ítems: 80 Básico (13 mínimos y 67 provisionales de fuente secundaria) y cinco por cada otra parte. verify:content conserva error explícito de cotejo oficial 2011. Consulta HTTP final a ISO devolvió 403; no se interpreta como enlace inexistente. Se generaron documentos/diagramas/capturas/exportación reales; identidades/firmas/otra máquina/motor Docker pendientes.


Cierre de verificación técnica: suite final de 33 casos Node aprobados y cero fallos, con caso HTTP multipart adicional (texto válido, HTML disfrazado, >10 MiB y sexta referencia). npm ci offline reproducido. Revisión documental independiente sin contradicciones materiales; dos precisiones menores aplicadas. Inventario final en docs/inventario_entrega.md.
