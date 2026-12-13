# ISO-Guía 29110: hipótesis de trabajo para revisión EGM

Fecha: 12 de diciembre de 2026. Autor configurado en Git: Paul Moreno; identidad académica y equipo por confirmar. Redacción de este artefacto asistida por IA. Estado: **alcance y cálculo confirmados por el usuario; revisión Goldfish autorizada; todavía no revisado ni aprobado como diseño**.

## Hipótesis

Una aplicación web con Node.js y SQLite permitirá a un equipo consultar las catorce partes exigidas por la actividad, evaluar organizaciones mediante listas con evidencia y obtener tableros, historial y reportes trazables. Docker Compose facilitará la instalación con datos persistentes; el trabajo seguirá tres semanas y producirá los siete entregables académicos, distinguiendo resultados reales, ejemplos ficticios y registros pendientes de participación humana.

## Alcance confirmado

M1 biblioteca, búsqueda y mapa; M2 fichas completas; M3 acceso oficial; M4 listas y evidencias; M5 indicadores y brechas; M6 exportación; M7 contenido y usuarios. Cumplir RF-01 a RF-15 y RNF-01 a RNF-07, separar presentación, negocio y datos, y permitir nuevas familias sin modificar código. Contraseñas con hash seguro y permisos comprobados en servidor.

Entregables: código preparado para GitHub e instalación reproducible; sistema con demostración y cuenta docente; informe técnico; evidencias GP/IS; manuales; exportación de organización ficticia; presentación y guion de diez minutos con tres participantes. Conservar editables, aplicar el formato de la guía e incluir diagramas, capturas reales y declaración de IA.

Tecnología y planificación confirmadas: Node.js, SQLite, Docker Compose y tres semanas. El acceso de esta sesión al motor Docker no bloquea preparar el sistema, pero cualquier prueba de contenedores no ejecutada se declarará pendiente.

## Reglas confirmadas como base de revisión

La especificación completa y sus casos previstos están en [04_reglas_calculo_propuestas.md](04_reglas_calculo_propuestas.md). Mantener T como total de ítems; distinguir ausencia de respuestas, cero revisado y todos NA; usar límites continuos sin redondear antes de clasificar; exigir evidencia registrada para mostrar Conforme; agregar conteos y mostrar cobertura del catálogo por separado.

El usuario confirmó este alcance y estas reglas mediante «si esta bien» en respuesta a la solicitud explícita de iniciar revisión Goldfish. El diseño todavía no está aprobado.

## Cuestiones que la revisión deberá cuestionar

La persistencia y el historial deben conservar tanto respuestas como el contenido que se evaluó. La edición y eliminación de normas no deben destruir evaluaciones previas. El diseño deberá concretar revisiones, archivado y comparación.

El diseño deberá precisar la asignación de organizaciones a usuarios y la matriz de permisos para administrador, evaluador y consultor. No tratar la invisibilidad de un botón como autorización suficiente.

Las ediciones de la actividad difieren en algunos casos del catálogo actual. Mantener las referencias académicas y explicar sucesoras; falta verificar el texto completo del Perfil Básico 2011 antes de afirmar cobertura de todas sus tareas. El registro inicial está en [05_fuentes_normativas_iniciales.md](05_fuentes_normativas_iniciales.md).

La cantidad de funcionalidades y documentación compite con el plazo de tres semanas y el conocimiento disponible del equipo. Evitar servicios adicionales sin necesidad; comprobar instalación y recorridos con pruebas y registrar lo que deba ejecutar personalmente el equipo.

## Alternativas consideradas

El usuario seleccionó Node.js con SQLite después de comparar Django/SQLite, Node.js/SQLite y Spring Boot/PostgreSQL. No atribuir motivos técnicos de rechazo al usuario: no expresó una razón para descartar las otras dos alternativas. Docker Compose quedó aceptado para facilitar el despliegue. Las bibliotecas, interfaz, sesiones y detalles del modelo se decidirán durante el diseño, conservando las aprobaciones EGM.

## Evidencia de partida para revisores

- Guía de actividad original de doce páginas.
- [Matriz de trazabilidad](01_matriz_trazabilidad.md).
- [Decisiones confirmadas y pendientes](02_decisiones_pendientes.md).
- [Procedencia del levantamiento](03_registro_lectura_y_estado.md).
- Reglas de cálculo y registro de fuentes enlazados arriba.

No existen código de producción ni pruebas del sistema. Esta hipótesis fue la entrada de la revisión conceptual: sus siete lentes nativas ya completaron el trabajo y dieron lugar a `concepts_brief.md` y `docs/egm/revision_concepto.md`. Las entradas exactas previas a estas correcciones editoriales se conservan en `docs/egm/entradas/` con manifiesto SHA-256. El diseño formal sigue pendiente de inicio y aprobación.
