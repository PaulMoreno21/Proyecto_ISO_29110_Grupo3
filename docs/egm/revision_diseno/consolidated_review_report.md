# Revisión consolidada del diseño ISO-Guía 29110

Target: `docs/designs/iso-guia-29110.md`, archivo completo; contenido en líneas 1–836 y salto final. SHA-256 de la entrada revisada: `2c96d73571cc35a691105998fd35f578c8ca38e40273e2f4fa5bfd312e4086cb`.

Las cinco etapas del preset completo terminaron. Diez revisores nativos trabajaron en contexto nuevo (`fork_turns: none`), sin editar el target. La exclusión de instrucciones del host no está verificada. Las tres primeras instancias de etapa 7 fallaron por límite de uso; cada una terminó después de un reintento. Ninguna revisión se contabiliza como limpia por un lanzamiento o un fallo. Las lecturas efectivas y resultados originales se conservan en los reportes enlazados.

| Etapa | Revisores y resultados brutos | Evidencia |
| --- | --- | --- |
| 5 | Zoom: 1 Major; Inventive: sin hallazgos | `s5_zoom_raw.md`, `s5_inventive_raw.md`, `zoom_out_report.md` |
| 6 | Comprehension: 1 Major, 2 Nit | `comprehension_report.md`, con paráfrasis originales |
| 7 | Design: 1 Major, 1 Nit; Structural: 1 Nit; Style: 4 Nit | `s7_design_raw.md`, `s7_structural_raw.md`, `s7_style_raw.md`, `critic_report.md` |
| 8 | Zoom: 2 Major reiterados, 1 Nit agrupado reiterado | `intermediate_zoom_out_report.md` |
| 9 | Readiness: 9 Major; Codebase: 4 Major; Style: 5 Nit | `s9_readiness_raw.md`, `s9_codebase_raw.md`, `s9_style_raw.md`, `implementation_readiness_report.md` |

Resultado bruto: **0 Blocker, 18 Major y 14 Nit**. Al eliminar repeticiones: **12 Major y 10 Nit**. Cero Blocker no acredita preparación completa: quedan contratos de implementación sin concretar. No se han implementado ni probado las capacidades descritas.

## Lista plana deduplicada y trazabilidad completa

Cada cita corresponde al target estable. Las líneas permiten comprobar el alcance antes de aplicar correcciones; las severidades originales se conservan.

| ID | Severidad | Discrepancia y motivo | Alcance y cita comprobable | Origen bruto |
| --- | --- | --- | --- | --- |
| M01 | Major | No se define cómo crear el primer administrador sin demostración; la administración requiere ya una cuenta. | Entorno/comandos, L514: «no […] crear credenciales por defecto»; Seguridad, L364. | S5-Z-1; S6-C-1; S8-Z-1; S9-R-1; S9-B-1 |
| M02 | Major | El límite individual de evidencia no acota almacenamiento total ni reserva de disco; se puede agotar la instalación. | Cargas, L621: «cinco evidencias por respuesta y 10 MiB por archivo»; Volumen, L400–406. | S7-D-1; S8-Z-2 |
| M03 | Major | JSON históricos sin estructuras, actor copiado ni serialización definida; riesgo de representaciones incompatibles. | Esquema, L546: «Copias JSON validadas con estructura conocida» y L552: «payload_json, payload_sha256». | S9-R-2 |
| M04 | Major | Dominios editoriales, formatos y conflictos de semillas sin contrato; repetir puede sobrescribir administración. | Esquema, L538: «document_type […] access_type […] verification_status»; L783: «minimum_items y mappings». | S9-R-3 |
| M05 | Major | Faltan campos/envelopes HTTP y versión al quitar evidencia; cliente y servidor deben inventar el protocolo. | Servicios, L578: «solicitudes JSON reciben código estable y mensaje»; rutas, L601–606. | S9-R-4 |
| M06 | Major | No se describe mantenimiento administrativo de norma–perfil. | Esquema, L539: «norm_profiles»; entidades permitidas, L619. | S9-R-5 |
| M07 | Major | No hay secuencia de confirmación/compensación entre archivo y SQLite ni recuperación tras interrupción. | Servicios, L570: «Referencia persistida; limpiar temporal ante error»; L621. | S9-R-6 |
| M08 | Major | Exclusión de mantenimiento y formato de manifiesto indefinidos; puede arrancar un escritor durante la copia. | Comandos, L520: «Con servicio detenido»; inventario, L699: «rechazo de servicio activo». | S9-R-7; S9-B-4 |
| M09 | Major | Falta mecanismo para presentación PDF y ZIP dentro de dependencias autorizadas. | Herramientas, L504: «pptxgenjs»; entregables, L757–758. | S9-R-8 |
| M10 | Major | Las fases no asignan archivos, superficies ejecutables y comandos de salida; pueden quedar imports incompletos. | Secuencia, L774: «La secuencia ejecuta la lista anterior por grupos». | S9-R-9 |
| M11 | Major | No se fija cómo todos los comandos cargan `.env` ni su precedencia. | Entorno, L526: «Configuración mediante .env local […] o variables de despliegue». | S9-B-2 |
| M12 | Major | Renovación de cookie/almacén y límite absoluto sin contrato conjunto ni pruebas de reloj. | Entorno, L528: «30 minutos de inactividad y máximo ocho horas»; almacén, L658. | S9-B-3 |
| N01 | Nit | Decisiones aprobadas siguen expresadas como futuras; confunde el estado del diseño. | Visión general L16–18 y decisiones T-01 a T-05. | S7-D-2; S7-S-1; S7-T-1; parte S8-Z-3 |
| N02 | Nit | La aceptación activa conserva un caso de la opción B no elegida. | T-01, L131: «Para B, comprobar además». | S7-T-2; parte S8-Z-3 |
| N03 | Nit | Repetición de caveats de atribución/decisiones distrae del contrato activo. | Decisiones y responsabilidades confirmadas, L87–306. | S7-T-3; parte S8-Z-3 |
| N04 | Nit | Abreviaturas de roles y cálculo carecen de una leyenda local completa. | Roles L96; fórmula/objetivos L30–50 y copias/recorridos. | S6-C-3; S7-T-4 |
| N05 | Nit | «Discrepancia de portada» no explica dos frente a tres semanas. | Tres semanas, L424–434. | S6-C-2 |
| N06 | Nit | El propio archivo final aún aparece como por crear. | Estado L6, alcance L498 e inventario L764. | S9-T-1 |
| N07 | Nit | Aprobación y ausencia de pruebas repetidas en varias secciones. | L498, L810 y L834. | S9-T-2 |
| N08 | Nit | Política de commits colocada dentro del párrafo de respaldos. | Inventario, L770: «no contienen commits atribuidos artificialmente». | S9-T-3 |
| N09 | Nit | Carga de rendimiento no precisa ítems por evaluación ni repeticiones por pantalla. | Casos, L797: «hasta trescientos ítems, cinco sesiones». | S9-T-4 |
| N10 | Nit | Login descrito como formulario ya autenticado. | Inventario, L670: «Formulario autenticado». | S9-T-5 |

Los desgloses de S8-Z-3 y la agrupación de dos observaciones en N04 explican que los conteos deduplicados no sean una simple resta de filas. Todos los identificadores brutos tienen destino; no se rebajan severidades ni se descartan Major. Las dependencias de fuente normativa completa y participación humana permanecen explícitas, separadas de estos hallazgos.

La resolución propuesta se conserva en `goldfish_review_report.md`. El target sigue intacto hasta la decisión del usuario.
