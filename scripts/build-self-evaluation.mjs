// Genera seed/autoevaluacion.json: autoevaluación del propio proyecto del Grupo 3 frente al
// Perfil Básico (ISO/IEC TR 29110-5-1-2:2011), antes y después de la revisión de calidad.
// Antes  = commit f1e7448 publicado en GitHub (12-dic-2026), primer estado entregado.
// Después = árbol corregido tras la revisión del 13-dic-2026.
// Formato de cada fila: [código, rol, antes, obs. antes, acción antes, después|null, obs. después, acción después, evidencias después]
// Un "después" null significa que el ítem no cambió (se conserva la respuesta copiada en la corrección).
import fs from 'node:fs';
const R=[
['GP.1.1','GP','P','El enunciado existía, pero contenía secciones como «Aceptación pendiente de participación real» y notas del proceso de redacción.','Reescribir el enunciado sin notas de borrador.','C','evidencias/enunciado_trabajo.md declara objetivo, alcance, módulos M1–M7 e instrucciones de entrega tomadas de la guía.','',['evidencias/enunciado_trabajo.md']],
['GP.1.2','GP','NC','Solo existía una plantilla de acta; no hay acuerdo de entrega registrado con el cliente.','Registrar el acuerdo de entrega con el CL en un acta.','P','Las instrucciones de entrega están en la guía y en el enunciado, pero no hay acuerdo firmado por el CL.','Firmar el acuerdo en acta_reunion_01.md con el docente.',[]],
['GP.1.3','GP','C','plan_proyecto.md desglosa el trabajo en cinco grupos con dependencias.','',null],
['GP.1.4','GP','P','Esfuerzo en rangos de horas por grupo; sin duración por tarea ni fechas reales de cierre.','Registrar fechas reales en cronograma.md.',null],
['GP.1.5','GP','P','Recursos listados (equipos, Node.js, GitHub); no se documenta capacitación.','Añadir la capacitación requerida al plan.',null],
['GP.1.6','GP','P','Roles definidos en asignacion_roles.md sin nombres de integrantes.','Asignar un integrante a cada rol.',null],
['GP.1.7','GP','P','Cronograma de tres semanas (Tabla 8) con dependencias; columna de fecha real vacía.','Completar fechas reales.',null],
['GP.1.8','GP','P','Esfuerzo estimado en horas; no se estima costo (proyecto académico sin presupuesto).','Registrar horas reales frente a las estimadas.',null],
['GP.1.9','GP','P','Siete riesgos registrados; R1 sin responsable ni estado y responsables sin nombre.','Completar R1 y asignar responsables.',null],
['GP.1.10','LT','NC','La estrategia indica Git/GitHub, pero la regla data/ de .gitignore excluía src/data: el repositorio no contenía la capa de datos.','Cambiar la regla a /data/ y versionar src/data.','P','.gitignore usa /data/ y src/data queda versionado; todavía no hay ramas ni commits de los tres integrantes.','Cada integrante trabaja en su rama y registra commits propios.',['.gitignore']],
['GP.1.11','GP','C','plan_proyecto.md consolida tareas, estimaciones, recursos, riesgos y estrategia de versiones.','',null],
['GP.1.12','GP','C','El alcance y los productos constan en el informe técnico y en el enunciado.','',null],
['GP.1.13','GP','NC','No hay registro de verificación del plan por el equipo.','Revisar el plan en reunión y registrar el acta.',null],
['GP.1.14','CL','NC','La tabla de aprobación del plan no tiene firmas del GP ni del CL.','Obtener la aprobación del CL.',null],
['GP.1.15','LT','P','Repositorio creado en GitHub (commit f1e7448), pero un clon no se podía ejecutar: faltaba src/data.','Versionar src/data y comprobar desde un directorio limpio.','C','El repositorio contiene todo el código; en un directorio limpio funcionan npm ci, db:migrate, seed:demo y start.','',['src/data/migrate.mjs']],
['GP.2.1','GP','P','reporte_avance.md describía avance con textos «pendiente», sin fecha ni autor; no hay actas de reuniones realizadas.','Fechar el reporte y registrar actas.','P','El reporte compara plan y real e incluye los defectos corregidos; sigue sin fecha, autor ni actas reales.','Completar fecha y autor; registrar las actas de las reuniones.',['evidencias/reporte_avance.md']],
['GP.2.2','GP','NC','Los cambios se aplicaban sin solicitud de cambio registrada; solo había una plantilla.','Registrar cada cambio (p. ej., unificar los ítems mínimos) como solicitud.',null],
['GP.2.3','GP','NC','Sin actas de seguimiento con el equipo.','Registrar una reunión semanal de seguimiento.',null],
['GP.2.4','GP','NC','Sin registro de reuniones con el cliente.','Registrar la revisión con el docente.',null],
['GP.2.5','LT','P','Procedimiento definido en registro_respaldo.md; registro con fechas vacías y respaldo no ejecutable desde el repositorio (faltaba src/data).','Versionar src/data y ejecutar un respaldo real.','P','npm run backup funciona y su prueba automatizada aprueba; el registro sigue sin fecha ni responsable.','Ejecutar un respaldo y registrarlo.',['evidencias/registro_respaldo.md']],
['GP.2.6','LT','NC','La restauración no podía probarse: scripts/restore.mjs importa src/data, ausente del repositorio.','Reconstruir src/data y repetir la prueba.','P','tests/persistence-backup.test.mjs aprueba la restauración en destino limpio y rechaza una copia corrupta; falta registrar una restauración manual.','Registrar una restauración manual en registro_respaldo.md.',['tests/persistence-backup.test.mjs']],
['GP.3.1','GP','P','El reporte compara fases planificadas y reales, sin fechas ni desviación de esfuerzo.','Agregar fechas y horas reales.',null],
['GP.3.2','GP','P','Se registraban tres defectos de código cerrados, pero no los de configuración ni el conteo de 80 ítems.','Registrar cada defecto con su corrección y verificación.','C','El reporte de avance y el informe de pruebas registran cada defecto con su estado antes y después; esta corrección cierra el ciclo.','',['evidencias/reporte_avance.md','docs/informe_pruebas.md']],
['GP.3.3','GP','P','Hay acciones correctivas, pero no se aprueban ni se registran como cambios.','Vincular cada acción a una solicitud de cambio.',null],
['GP.4.1','CL','NC','El acta de aceptación solo existe como plantilla.','Firmar el acta de aceptación en la defensa.',null],
['GP.4.2','LT','NC','El repositorio publicado no reflejaba el producto: faltaba src/data y los PDF tenían textos «pendiente».','Publicar el producto completo con los PDF regenerados.','P','Código completo y PDF regenerados listos para el commit final; falta etiquetar la versión de entrega.','Crear la etiqueta v1.0 después del último push.',[]],
['IS.1.1','GP','NC','No hay evidencia de revisión del plan con el equipo al iniciar la implementación.','Registrar la revisión en un acta.',null],
['IS.1.2','LT','NC','package.json exigía Node >=24.15 <25 (el equipo usa 22.16: EBADENGINE) y faltaba src/data: la aplicación no arrancaba desde un clon.','Ajustar engines y versionar src/data.','C','engines >=22.13; con Node 22.16 en un directorio limpio se ejecutaron npm ci, db:migrate, seed:demo y start; /health responde ok.','',['package.json','README.md']],
['IS.2.1','GP','P','El rol AN está definido sin integrante asignado.','Asignar el rol.',null],
['IS.2.2','AN','C','docs/01_matriz_trazabilidad.md especifica RF-01 a RF-15 y RNF-01 a RNF-07.','',null],
['IS.2.3','AN','P','La matriz relaciona requisitos con módulos y pruebas; no hay revisión entre pares registrada.','Registrar la revisión de requisitos.',null],
['IS.2.4','CL','NC','validacion_requisitos.md no registra revisor ni resultado.','Validar con el docente en la demostración.',null],
['IS.2.5','AN','C','docs/manual_usuario.md contiene el borrador del manual de usuario.','',null],
['IS.2.6','ET','P','Borrador sin verificación registrada; describía la cobertura del Básico como «pendiente».','Verificar el manual con otro integrante.','P','Manual actualizado a 67 tareas sin textos pendientes; sigue sin verificación registrada.','Un integrante sigue el manual y registra observaciones.',['docs/manual_usuario.md']],
['IS.2.7','LT','C','Los requisitos están versionados en el repositorio.','',null],
['IS.3.1','GP','P','El rol DIS está definido sin integrante asignado.','Asignar el rol.',null],
['IS.3.2','DIS','C','El diseño cubre M1–M7 según la matriz de trazabilidad.','',null],
['IS.3.3','DIS','P','Arquitectura y modelo de datos documentados en docs/diagramas, pero el código de la capa de datos no estaba en el repositorio.','Reconstruir la capa de datos conforme al modelo.','C','src/data implementa el esquema: 20 tablas y 27 triggers de integridad, conforme al modelo de datos y a las reglas de historial.','',['src/data/migrate.mjs','docs/diagramas/modelo_datos.mmd']],
['IS.3.4','ET','P','Revisión de código con cuatro hallazgos registrada; sin revisión formal del diseño.','Registrar la revisión del diseño.',null],
['IS.3.5','PR','C','tests/ define 33 casos de integración y 2 recorridos E2E.','',null],
['IS.3.6','PR','P','Dos casos dependían de la posición del ítem (items[3], items[4]) y fallaban al cambiar el catálogo.','Seleccionar los ítems por código.','C','Las pruebas seleccionan los ítems por código (GP.2.5 y GP.3.1); 33/33 aprobadas.','',['tests/evidence-reports.test.mjs']],
['IS.3.7','AN','C','La matriz relaciona cada RF con su archivo de prueba.','',null],
['IS.3.8','LT','NC','El diseño de datos no estaba bajo control de versiones.','Versionar el esquema.','C','El esquema está versionado como migración 1 en src/data/migrate.mjs.','',['src/data/migrate.mjs']],
['IS.4.1','GP','P','El rol PR está definido sin integrantes asignados.','Asignar el rol.',null],
['IS.4.2','PR','C','El código separa http, services, repositories y data según la arquitectura.','',null],
['IS.4.3','PR','P','Componentes construidos, excepto la capa de datos ausente del repositorio.','Reconstruir src/data.','C','Todos los componentes están en el repositorio; la capa de datos se reconstruyó a partir de las consultas del código.','',['src/data/database.mjs']],
['IS.4.4','PR','NC','Desde un clon, npm test: 0 de 33 (los 6 archivos fallan con ERR_MODULE_NOT_FOUND src/data/database.mjs).','Reconstruir src/data y repetir la suite.','C','npm test: 33 de 33 aprobadas, 0 fallos.','',['tests/evaluations.test.mjs']],
['IS.4.5','PR','P','Los defectos de código se corrigieron con prueba previa; los de configuración no se habían detectado.','Revisar configuración e instalación.','C','evidencias/registro_defectos.md registra 13 defectos con severidad, causa, antes y después: 12 cerrados y 1 abierto.','',['evidencias/registro_defectos.md','docs/informe_pruebas.md']],
['IS.4.6','AN','P','La matriz vincula requisitos con módulos, no con archivos de código.','Añadir la columna de archivos.',null],
['IS.4.7','LT','NC','src/data quedó fuera de Git por la regla data/ de .gitignore.','Corregir la regla.','C','.gitignore usa /data/; src/data aparece como archivo versionable.','',['.gitignore']],
['IS.5.1','GP','P','Responsable de integración sin nombre.','Asignar el rol.',null],
['IS.5.2','PR','C','playwright.config.mjs y tests/ui.spec.mjs preparan los recorridos en navegador.','',null],
['IS.5.3','LT','NC','La aplicación no arrancaba desde el repositorio (faltaba src/data).','Integrar la capa de datos.','C','El servidor arranca; biblioteca, lista de 67 tareas y tablero responden con la demo.','',['src/server.mjs']],
['IS.5.4','PR','NC','Los recorridos E2E no se podían ejecutar desde el repositorio (0 de 2).','Repetir tras integrar src/data.','C','npm run test:e2e: 2 de 2 aprobados (Edge, headless).','',['tests/ui.spec.mjs']],
['IS.5.5','PR','P','Solo había pruebas de regresión para los defectos de código.','Repetir la suite completa tras cada corrección.','C','Tras cada corrección se repitió la suite completa: 33/33 y 2/2.','',['docs/informe_pruebas.md']],
['IS.5.6','AN','P','La matriz declaraba «13 mínimos + 67 entradas secundarias provisionales» (80 ítems).','Actualizar la trazabilidad a 67 tareas.','C','La matriz y el informe declaran 67 tareas con los 13 mínimos integrados.','',['docs/01_matriz_trazabilidad.md','seed/basic-task-index.json']],
['IS.5.7','LT','P','manual_tecnico.md exigía Node.js 24.15 o posterior de la rama 24.','Ajustar al entorno real.','C','El manual técnico indica Node.js 22.13 o superior (probado con 22.16 y 24.15).','',['docs/manual_tecnico.md']],
['IS.5.8','ET','NC','La guía de operación no se podía seguir desde el repositorio.','Seguir el manual en un directorio limpio.','C','Se siguió el manual con un directorio de datos limpio: migración, carga de la demo y arranque correctos.','',['docs/manual_tecnico.md']],
['IS.5.9','AN','P','El manual de usuario describía la cobertura del Básico como «pendiente».','Actualizar el manual.','C','El manual describe las 67 tareas y el uso de la lista sin textos pendientes.','',['docs/manual_usuario.md']],
['IS.5.10','ET','NC','No hay verificación del manual por un usuario.','Un usuario nuevo sigue el manual y registra observaciones.',null],
['IS.5.11','LT','NC','La configuración del producto en GitHub estaba incompleta.','Completar la configuración.','P','Configuración completa en el árbol de trabajo; falta commit y etiqueta de versión.','Commit, push y etiqueta v1.0.',[]],
['IS.6.1','GP','P','Responsable de la entrega sin nombre.','Asignar el rol.',null],
['IS.6.2','LT','NC','La configuración del repositorio no se había revisado antes de entregar.','Revisar la configuración.','C','La revisión del 13-dic-2026 detectó src/data excluido, engines incompatible y archivos del proceso de redacción; todos corregidos.','',['evidencias/reporte_avance.md']],
['IS.6.3','LT','C','manual_tecnico.md describe instalación, respaldo y restauración.','',null],
['IS.6.4','ET','NC','Los procedimientos de mantenimiento no eran ejecutables desde el repositorio.','Verificar respaldo y restauración.','P','Respaldo y restauración verificados por prueba automatizada; sin verificación manual registrada.','Registrar una ejecución manual.',['tests/persistence-backup.test.mjs']],
['IS.6.5','LT','P','Documentación versionada, pero los scripts de mantenimiento dependían de src/data ausente.','Versionar src/data.','C','Scripts de mantenimiento y su capa de datos versionados juntos.','',['scripts/backup.mjs']],
['IS.6.6','GP','NC','La configuración de software publicada estaba incompleta.','Entregar la configuración completa.','P','Configuración, manual de usuario y documento de mantenimiento listos; falta el acta de entrega firmada.','Firmar el acta de aceptación.',['docs/manual_usuario.md','docs/manual_tecnico.md']]
];
const BEFORE_EVIDENCE={'GP.1.3':['evidencias/plan_proyecto.md'],'GP.1.11':['evidencias/plan_proyecto.md'],'GP.1.12':['docs/informe_tecnico.md'],'IS.2.2':['docs/01_matriz_trazabilidad.md'],'IS.2.5':['docs/manual_usuario.md'],'IS.2.7':['docs/01_matriz_trazabilidad.md'],'IS.3.2':['docs/01_matriz_trazabilidad.md'],'IS.3.5':['tests/helpers.mjs'],'IS.3.7':['docs/01_matriz_trazabilidad.md'],'IS.4.2':['src/app.mjs'],'IS.5.2':['playwright.config.mjs'],'IS.6.3':['docs/manual_tecnico.md']};
const role={GP:'GP – Gestor del proyecto',LT:'LT – Líder técnico',AN:'AN – Analista',DIS:'DIS – Diseñador',PR:'PR – Programador',CL:'CL – Cliente (docente)',ET:'ET – Equipo de trabajo'};
const out={
  schemaVersion:1,
  description:'Autoevaluación del proyecto ISO-Guía 29110 del Grupo 3 con su propio sistema, frente al Perfil Básico. Antes: commit f1e7448 (12-dic-2026). Después: correcciones de la revisión de calidad (13-dic-2026).',
  repository:'https://github.com/PaulMoreno21/Proyecto_ISO_29110_Grupo3',
  scope:{key:'G3-PROYECTO',type:'project',name:'ISO-Guía 29110 — proyecto del Grupo 3 (autoevaluación)',team_size:3,target_profile:{family_code:'ISO29110',code:'basic'},member_keys:['DEMO-evaluator','DEMO-consultant']},
  norm:{family_code:'ISO29110',code:'5-1-2',edition:'2011'},
  evaluator_key:'DEMO-evaluator',
  before:{key:'G3-ANTES',ref:'f1e7448',response_date:'2026-12-13'},
  after:{key:'G3-DESPUES',ref:'main',response_date:'2026-12-13'},
  items:R.map(([code,r,bv,bo,ba,av,ao,aa,ae])=>({code,responsible:role[r],
    before:{value:bv,observation:bo,improvement_action:ba,evidence:BEFORE_EVIDENCE[code]||[]},
    after:av?{value:av,observation:ao,improvement_action:aa,evidence:ae}:null}))
};
if(out.items.length!==67)throw Error('Se esperaban 67 ítems: '+out.items.length);
fs.writeFileSync(new URL('../seed/autoevaluacion.json',import.meta.url),JSON.stringify(out,null,1)+'\n');
const count=k=>Object.fromEntries(['C','P','NC','NA'].map(v=>[v,out.items.filter(i=>(k==='before'?i.before.value:(i.after?.value||i.before.value))===v).length]));
console.log('antes',count('before'),'después',count('after'));
