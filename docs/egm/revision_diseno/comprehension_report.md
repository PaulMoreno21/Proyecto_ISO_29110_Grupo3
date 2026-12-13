**What this proposes**

El documento propone construir ISO-Guía 29110, una aplicación web para consultar catorce partes normativas y evaluar organizaciones o proyectos independientes mediante listas, respuestas, evidencias, indicadores e informes. Utilizará Node.js, Express/EJS y SQLite, con permisos por rol y asignación de ámbito, copias de contenido por evaluación y cierre inmutable con correcciones vinculadas. La entrega incluye aplicación, documentación, evidencias GP/IS y presentación; la aceptación de cobertura completa del Perfil Básico depende todavía de consultar y verificar la fuente de 2011.

**How the existing system works, per this document**

El documento declara que no existe una aplicación previa ni una descripción comprobada del procedimiento actual del equipo. Existen requisitos y documentos preparatorios enlazados, decisiones de diseño aprobadas y algunas comprobaciones del entorno, pero no código de producción ni pruebas del sistema ejecutadas. Por ello, los componentes, rutas, tablas, comandos y archivos marcados Crear o Generar describen trabajo futuro.

**S6-C-1 — Major**

- **Sección:** «Seguridad e inicio de sesión», «Entorno, dependencias y comandos» y «Secuencia de construcción y controles», líneas 364, 511–514 y 776–777.
- **Cita:** «La instalación de producción requerirá crear credenciales propias»; «arrancar una instancia sin datos».
- **Razonamiento:** No se explica cómo se crea el primer administrador en una instalación limpia. La migración no carga datos, el arranque no crea credenciales, la demostración es opcional y la administración de usuarios requiere ya un administrador autenticado. Un lector nuevo puede entender las funciones posteriores, pero no puede reconstruir el paso que permite comenzar a utilizarlas en producción.
- **Recomendación:** Documentar el mecanismo inicial para crear el administrador, su comando o procedimiento, sus entradas y la condición que impide reutilizarlo indebidamente después de la inicialización.

**S6-C-2 — Nit**

- **Sección:** «Lista única de archivos a crear o modificar», línea 743.
- **Cita:** «Tres semanas acordadas, hitos y discrepancia de portada».
- **Razonamiento:** «Discrepancia de portada» aparece sin explicar qué datos discrepan, en qué portada ni qué efecto tendrá en el cronograma. El resto del documento distingue correctamente las tres semanas acordadas de las fechas pendientes, pero no permite comprender esta referencia concreta.
- **Recomendación:** Añadir una frase que identifique la discrepancia y el criterio aplicado, o acompañar la referencia con un enlace y localizador precisos.

**S6-C-3 — Nit**

- **Sección:** «Lista única de archivos a crear o modificar», línea 742.
- **Cita:** «Plantilla con GP/LT/AN/DIS/PR/CL».
- **Razonamiento:** El documento desarrolla GP y menciona líder técnico y cliente, pero no presenta una correspondencia explícita para toda esta lista de códigos de responsabilidades. Un integrante nuevo no puede identificar con certeza los seis roles que deberá completar en la plantilla.
- **Recomendación:** Escribir los nombres completos junto a los códigos o incorporar una pequeña leyenda de roles documentales, conservando la distinción ya explicada respecto de los permisos de la aplicación.

No identifico secciones que no pueda parafrasear ni hallazgos Blocker de comprensión.

Confirmo mi identidad como **Comprehension Goldfish nativo nuevo**, en **Mode: REVIEW**, y mi actuación estrictamente de solo lectura. Leí íntegramente la persona `comprehension.md` y el target `docs/designs/iso-guia-29110.md`: FeatureRange 1–493 y DetailedRange 494–836. No recibí GoldfishContext, no consulté archivos adicionales ni abrí enlaces, fuentes, brief, matriz, manifiestos, reportes, memoria o historial; no ejecuté pruebas ni escribí archivos.
