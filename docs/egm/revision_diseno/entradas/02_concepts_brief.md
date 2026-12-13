# ISO-Guía 29110 — brief conceptual

- **Autor:** Paul Moreno, según configuración Git; identidad académica y equipo pendientes de confirmar.
- **Fecha:** 2026-12-12.
- **Estado:** brief aprobado por el usuario mediante «continuemos si apruebo el brief»; revisión conceptual Goldfish completada y redacción asistida por IA. Se autoriza iniciar egm-draft. El diseño formal y las decisiones concretas de arquitectura todavía requieren sus aprobaciones; las condiciones de revisión se incorporan como asuntos que el diseño debe resolver.

## Overview

Una aplicación web permitirá consultar las catorce partes exigidas por la actividad, evaluar organizaciones con listas y evidencias, y producir tableros, historial y reportes cuyo origen pueda comprobarse. El alcance confirmado comprende siete módulos y siete entregables académicos, con Node.js, SQLite, Docker Compose y un plazo de tres semanas.

Precisión posterior del usuario: dar prioridad a la cobertura completa del Perfil Básico y a reutilizar el sistema en otros proyectos. El Básico es un perfil: su cobertura incluye Gestión del Proyecto (GP) e Implementación de Software (IS), con actividades, tareas y evidencias verificables. El catálogo mantiene además Entrada, Intermedio y Avanzado, junto con las restantes partes exigidas por la Tabla 6. Reutilización significa crear otros proyectos, conservar sus evaluaciones e historiales independientes y compartir el catálogo administrable sin cambiar código para cada proyecto; no presupone una arquitectura distribuida ni una capacidad ilimitada de SQLite.

El beneficio esperado es poder localizar una parte y su edición, reconstruir un resultado desde sus respuestas y recuperar evaluaciones anteriores conservando lo evaluado. Es una hipótesis de valor: los documentos revisados no describen cómo trabaja hoy el equipo ni acreditan ahorros de tiempo. Ese procedimiento y el beneficio para administrador, evaluador y consultor requieren validación humana.

## Analysis

Siete revisores nativos independientes completaron la evaluación conceptual con sus personas y el estándar Heilmeier, leyendo íntegramente los mismos cuatro documentos explícitos. No encontraron bloqueos para continuar la síntesis. Sus 28 Major y 9 Nit brutos se agrupan en 11 Major y 3 Nit en [la revisión deduplicada](docs/egm/revision_concepto.md); los [reportes originales](docs/egm/revisiones/) conservan el detalle y las [copias de entradas](docs/egm/entradas/) preservan la base revisada. La ausencia de código y pruebas ejecutadas corresponde a esta fase y no fue considerada defecto.

Las condiciones de viabilidad más importantes siguen pendientes:

- **Capacidad y plazo:** tres semanas tienen que conectarse con disponibilidad real, estimación por bloques y exámenes intermedios. Contenido, construcción, pruebas, documentación y participación humana compiten por la misma capacidad. No se conocen todavía horas, costes de acceso ni disponibilidad; no se inventan cifras.
- **Cobertura normativa:** el conjunto revisado declara pendiente el texto completo del Perfil Básico 2011. Sin correspondencia tarea–ítem–fuente no puede afirmarse RF-06 completo. Los trece mínimos académicos son una base provisional; ni el catálogo ni una edición sucesora prueban todas las tareas de 2011. Debe comunicarse la limitación sin cambiar la fórmula.
- **Historia interpretable:** parte estable, edición oficial y revisión de lista tienen que distinguirse. La evaluación anterior debe conservar respuestas, estructura, referencias de evidencia y contexto de cálculo. Cambios del catálogo, archivo o retiro de evidencia necesitan efectos definidos sobre consulta actual, historial y reportes.
- **Verificación del recorrido:** el usuario debe reconocer organización, norma, edición y evaluación activas, distinguir nueva de existente y conocer si guardó su respuesta. La comprobación del primer uso complementa el criterio confirmado de marcado rápido.
- **Operación comprobable:** persistencia por reinicio no demuestra recuperación. Se propone verificar restauración conjunta de datos y archivos, reproducir un reporte y diagnosticar fallos con registros locales proporcionales. Deben definirse volumen académico y límites de adjuntos antes de juzgar tiempos de carga.
- **Extensión coherente:** agregar familias sin código exige que navegación, listas, indicadores y exportación puedan usar estructuras de apartados distintas de GP/IS. La extensión prometida comprende contenido compatible con las reglas vigentes; no implica admitir automáticamente fórmulas futuras.

La lente inventiva no detectó un falso compromiso. Las reglas ya permiten responder C rápidamente y señalar «Pendiente de evidencias» sin cambiar el porcentaje; también separan edición académica y sucesora. La segmentación del trabajo y la resolución temprana de dependencias son propuestas opcionales: facilitan comprobar avances, pero añaden coordinación e investigación inicial. No justifican servicios nuevos.

El resultado ideal es una aplicación que use las tecnologías elegidas, conserve el contexto histórico y genere tablero e informe coherentes desde las mismas reglas. Los documentos académicos deben reflejar trabajo auténtico, con ejemplos ficticios y validaciones humanas pendientes claramente identificados.

## Goals vs. Non-Goals

**Objetivos dentro del alcance confirmado:**

- M1 biblioteca, búsqueda y mapa; M2 fichas completas; M3 acceso oficial; M4 listas y evidencias; M5 indicadores y brechas; M6 exportación; M7 contenido y usuarios.
- RF-01–RF-15, RNF-01–RNF-07, catorce partes académicas, trece mínimos y todas las tareas verificadas del Perfil Básico; base y enmienda de 3-2 vinculadas sin convertirla en una decimoquinta parte.
- Separar presentación, negocio y datos; agregar familias sin modificar código; hash seguro y permisos comprobados en servidor.
- Siete entregables: código/instalación, sistema y demostración, informe, evidencias GP/IS, manuales, exportación ficticia y presentación de diez minutos con tres participantes.
- Aplicar las [reglas confirmadas](docs/04_reglas_calculo_propuestas.md), conservar editables, fuentes, capturas reales y declaración de IA.
- Reutilizar el sistema en distintos proyectos: catálogo común de familias/normas e información de evaluación separada por proyecto; evidencias, responsables, permisos, brechas e historial con contexto inequívoco. Comprobar dos proyectos distintos sin que responder o editar una evaluación altere la del otro.

**Fuera de los objetivos de esta fase:**

- Implementar código, seleccionar bibliotecas, resolver pantallas/esquema o aprobar diseño formal.
- Certificar organizaciones, afirmar suficiencia automática de evidencias o redistribuir textos normativos de pago.
- Inventar reuniones, firmas, aportes de integrantes, pruebas o resultados humanos.
- Sustituir las ediciones académicas por sucesoras, cambiar cálculo/tecnología/plazo o reducir requisitos sin acuerdo.
- Añadir servicios distribuidos, una plataforma genérica para fórmulas futuras o consumo de IA en ejecución sin una necesidad acordada.

## Alternatives Weighed

| Alternativa | Estado y atribución |
| --- | --- |
| Node.js / SQLite | Seleccionada por el usuario. No se atribuye una justificación técnica que no expresó. |
| Django / SQLite | Comparada antes de la selección; no elegida. El usuario no indicó un motivo de descarte. |
| Spring Boot / PostgreSQL | Comparada antes de la selección; no elegida. El usuario no indicó un motivo de descarte. |
| Docker Compose | Aceptado para facilitar instalación reproducible y persistencia; pruebas no ejecutadas deben declararse pendientes. |
| Reutilizar matriz, casos de cálculo y registro de fuentes como exámenes | Propuesta de revisores para evitar listas divergentes; todavía no aprobada como decisión nueva. |
| Resolver dependencias y construir por bloques verificables | Propuesta de segmentación/acción preliminar, con coste de coordinación. Mantiene el alcance, pendiente de acuerdo. |

No se proponen cambios de tecnología. Tampoco se convierten propuestas de revisión en alternativas rechazadas por el autor.

## Key Decisions & Staging for Next Steps

**Decisiones ya confirmadas, conservadas:** Node.js, SQLite, Docker Compose, tres semanas y alcance completo. El cálculo mantiene T como total de ítems, distingue ausencia de respuestas/cero revisado/todos NA, clasifica sin redondear previamente, exige evidencia registrada para Conforme y agrega conteos de la evaluación más reciente de cada norma activa. Cobertura de revisión, cobertura del catálogo y porcentaje son distintos. La existencia documental no prueba suficiencia ni certificación.

**Condiciones propuestas para preparar decisiones posteriores, todavía no aprobadas:**

1. Completar una descripción verificada del procedimiento actual, roles, disponibilidad y rangos de esfuerzo; identificar responsables reales y costes pendientes. Si la capacidad no alcanza, exponerlo para decisión sin recortar el alcance.
2. Situar temprano el acceso autorizado a 2011 y su inventario tarea–ítem. Mantener contenido provisional y limitaciones visibles hasta cerrar esa dependencia.
3. Antes de construir, acordar identidad/edición/revisión, unidad histórica, ciclo de evidencia, activación/archivado y asignación de organizaciones/permisos. Definir también contexto del recorrido y extensión a apartados variables.
4. Proponer tres puntos de control dentro de las semanas confirmadas: cobertura y dependencias identificadas; recorrido integrado de evaluación, tablero, historial y exportación; instalación/restauración y entregables contrastados. Su orden y reparto concretos requieren capacidad real; no son un cronograma aprobado.
5. Reutilizar la [matriz de aceptación](docs/01_matriz_trazabilidad.md) y [casos previstos](docs/04_reglas_calculo_propuestas.md). Añadir escenarios de cambio de contenido/evidencia, restauración conjunta, reproducción de reportes, familia sin GP/IS y primer uso. Definir volumen, medición de rendimiento y diagnóstico mínimo.
6. Mantener el estado editorial consistente: reglas confirmadas; diseño pendiente; recomendaciones de revisores pendientes. Expandir abreviaturas en su primera aparición.
7. Precisar en el diseño la relación entre organización y proyecto y el ámbito de cada tablero/exportación. La fórmula aprobada no cambia. Si una organización agrupa varios proyectos, acordar expresamente qué evaluaciones entran en un agregado organizacional; no mezclar proyectos ni modificar silenciosamente el criterio de evaluación más reciente por norma. Comprobar administración de contenido nuevo sin recompilación y aislamiento de evaluaciones entre proyectos.

Tras la aprobación explícita del usuario, este artefacto pasa a ser la entrada de egm-draft. La autorización permite redactar y revisar el diseño por secciones; no afirma implementación, commits o publicación ya realizados.

**Límites de la revisión:** las entradas fueron exclusivamente `docs/06_hipotesis_para_revision.md`, `docs/04_reglas_calculo_propuestas.md`, `docs/01_matriz_trazabilidad.md` y `docs/05_fuentes_normativas_iniciales.md`, además de persona/estándar. Las siete lentes se ejecutaron en rondas 2+2+2+1 por el máximo global de cuatro agentes contando raíz y sintetizador, sin intercambiar hallazgos. `fork_turns: "none"` aísla conversación; exclusión de instrucciones del host no verificada. Ninguna lente falló ni quedó `not run`. Investigación posterior o documentos ajenos a esta lista no fueron revisados por estas lentes.

La precisión sobre cobertura y otros proyectos se incorporó después de esa ronda por instrucción del usuario. No se atribuye su revisión a las siete lentes ya finalizadas; deberá contrastarse en el diseño y su revisión posterior.

