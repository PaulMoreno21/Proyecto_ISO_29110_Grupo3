// Asigna a cada ítem del catálogo un producto de trabajo concreto y el rol responsable.
// Roles del Perfil Básico: GP gestor del proyecto, LT líder técnico, AN analista, DIS diseñador,
// PR programador, CL cliente, ET equipo de trabajo. Los 13 ítems que integran un mínimo de la
// Tabla 7 de la guía conservan el producto y el rol tomados de esa tabla.
// Uso: node scripts/build-item-products.mjs  (reescribe seed/catalog.json)
import fs from 'node:fs';

const BASIC={
'GP.1.2':['Instrucciones de entrega acordadas con el cliente: productos, medio, fecha y condiciones de aceptación (sección del plan del proyecto)','GP, CL'],
'GP.1.3':['Plan del proyecto: lista de tareas (desglose del trabajo) con sus productos asociados','GP, LT'],
'GP.1.4':['Plan del proyecto: duración estimada de cada tarea','GP, LT'],
'GP.1.5':['Plan del proyecto: recursos humanos, materiales, equipos y herramientas, con la capacitación requerida','GP, LT'],
'GP.1.6':['Composición del equipo de trabajo: rol asignado a cada integrante','GP'],
'GP.1.7':['Calendario de tareas con fechas de inicio y fin y dependencias entre tareas','GP, LT'],
'GP.1.8':['Estimación del esfuerzo (horas-persona) y del costo del proyecto','GP'],
'GP.1.9':['Registro de riesgos: descripción, probabilidad, impacto, respuesta y responsable','GP, LT'],
'GP.1.10':['Estrategia de control de versiones: herramienta, repositorio, ramas, nomenclatura y frecuencia de respaldo','GP, LT'],
'GP.1.12':['Plan del proyecto: descripción del producto, alcance, objetivos y entregables','GP'],
'GP.1.13':['Resultados de verificación del plan del proyecto (revisión registrada con observaciones)','GP, LT'],
'GP.1.14':['Registro de reunión con la aceptación del plan por el cliente','CL, GP'],
'GP.1.15':['Repositorio del proyecto creado según la estrategia de control de versiones','LT'],
'GP.2.3':['Registro de reunión de revisión con el equipo: acuerdos, responsables y fechas','GP, LT, ET'],
'GP.2.4':['Registro de reunión de revisión con el cliente: acuerdos y cambios solicitados','GP, CL'],
'GP.2.6':['Repositorio recuperado y registro de la recuperación realizada','GP, LT'],
'GP.3.2':['Registro de correcciones: acción correctiva, responsable, fecha y estado de cada desviación','GP, LT'],
'GP.3.3':['Solicitud de cambio por desviación, con su impacto en requisitos, plan o costo','GP, LT'],
'GP.4.2':['Repositorio del proyecto actualizado con la configuración final entregada','GP'],
'IS.1.2':['Entorno de implementación configurado: herramientas, versiones y repositorio disponibles para el equipo','LT'],
'IS.2.1':['Asignación de tareas de análisis de requisitos a los integrantes del equipo','LT'],
'IS.2.2':['Especificación de requisitos: requisitos funcionales y no funcionales identificados y priorizados','AN, CL'],
'IS.2.3':['Resultados de verificación de la especificación de requisitos (correcta, completa y verificable)','AN'],
'IS.2.5':['Documentación de usuario preliminar, cuando corresponde','AN'],
'IS.2.6':['Resultados de verificación de la documentación de usuario preliminar','AN'],
'IS.2.7':['Configuración del software con la especificación de requisitos y la documentación de usuario como línea base','LT'],
'IS.3.1':['Asignación de tareas de diseño a los integrantes del equipo','LT'],
'IS.3.2':['Especificación de requisitos comprendida por el diseñador, con dudas resueltas y registradas','AN, DIS'],
'IS.3.4':['Resultados de verificación del diseño de software','DIS, AN'],
'IS.3.5':['Casos y procedimientos de prueba de integración y de sistema','DIS'],
'IS.3.6':['Resultados de verificación de los casos y procedimientos de prueba','DIS, AN'],
'IS.3.7':['Registro de trazabilidad: requisitos → elementos de diseño → casos de prueba','DIS'],
'IS.3.8':['Configuración del software con diseño, casos de prueba y registro de trazabilidad','LT'],
'IS.4.1':['Asignación de tareas de construcción a los programadores','LT'],
'IS.4.2':['Diseño de software comprendido por los programadores, con dudas resueltas','PR'],
'IS.4.3':['Componentes de software construidos o actualizados según el diseño','PR'],
'IS.4.5':['Registro de correcciones de defectos detectados en las pruebas unitarias','PR'],
'IS.4.6':['Registro de trazabilidad actualizado con los componentes de software','PR'],
'IS.4.7':['Configuración del software con componentes y registro de trazabilidad','LT'],
'IS.5.1':['Asignación de tareas de integración y pruebas','LT'],
'IS.5.2':['Entorno de pruebas preparado y casos de prueba comprendidos','PR'],
'IS.5.3':['Software integrado a partir de los componentes, con casos de prueba actualizados','PR'],
'IS.5.5':['Registro de correcciones y resultados de las pruebas de regresión','PR'],
'IS.5.6':['Registro de trazabilidad actualizado tras la integración','PR'],
'IS.5.7':['Guía de operación del producto (instalación y operación), cuando corresponde','DIS'],
'IS.5.8':['Resultados de verificación de la guía de operación','DIS'],
'IS.5.9':['Documentación de usuario del software (manual de usuario), cuando corresponde','AN'],
'IS.5.10':['Resultados de verificación de la documentación de usuario','AN, CL'],
'IS.5.11':['Configuración del software con casos de prueba, reporte de pruebas, guía de operación y documentación de usuario','LT'],
'IS.6.1':['Asignación de tareas de entrega','LT'],
'IS.6.2':['Configuración del software revisada y comprendida antes de la entrega','LT'],
'IS.6.3':['Documentación de mantenimiento: arquitectura, entorno, procedimientos de respaldo y restauración','DIS'],
'IS.6.4':['Resultados de verificación de la documentación de mantenimiento','DIS, LT'],
'IS.6.5':['Configuración del software con la documentación de mantenimiento','LT'],
};

const OTHERS={
'1-1':[['Ficha de contexto de la entidad: número de personas, tipo de producto y proyectos en curso','GP'],['Lista de interesados con sus objetivos frente a la norma','GP'],['Tabla de documentos de la familia que se usarán, clasificados por tipo','GP, LT'],['Justificación escrita del perfil elegido','GP'],['Lista de documentos utilizados con su edición y año','LT']],
'1-2':[['Glosario del proyecto con la referencia normativa de cada término','AN'],['Definiciones acordadas de proceso, actividad, tarea y producto de trabajo (en el glosario)','GP, ET'],['Nota aclaratoria sobre perfil, evaluación y certificación en los documentos del proyecto','GP'],['Resultado de revisión terminológica de fichas y listas','AN'],['Registro de dudas terminológicas con su resolución','AN, ET']],
'2-1':[['Descripción del contexto y destinatarios del perfil','GP'],['Criterios de selección de procesos documentados','GP, LT'],['Tabla de características del perfil elegido','LT'],['Matriz de trazabilidad prácticas → objetivos','GP'],['Resultado de revisión de coherencia del perfil','GP, LT']],
'3-1':[['Plan de evaluación: alcance, procesos y participantes','Evaluador, GP'],['Plan de recopilación y revisión de evidencias','Evaluador'],['Tabla de responsabilidades y criterios de calificación','Evaluador, GP'],['Registro de hallazgos vinculado a cada evidencia examinada','Evaluador'],['Informe de evaluación con resultados, limitaciones y acciones de seguimiento','Evaluador, GP']],
'3-2':[['Declaración del perfil y alcance a certificar','Dirección de la entidad, GP'],['Constancia de acreditación del organismo certificador seleccionado','Dirección de la entidad'],['Expediente documental para la auditoría','GP'],['Registro de hallazgos de auditoría y su seguimiento','GP'],['Nota de consulta de la edición 2018 y la enmienda 2025','GP']],
'4-1':[['Justificación del perfil de software aplicable','GP'],['Lista de resultados y productos esperados del perfil','GP, LT'],['Matriz requisitos del perfil → prácticas del proyecto','GP, LT'],['Asignación de responsables de revisión por proceso','GP'],['Registro de exclusiones justificadas','GP, CL']],
'5-1-1':[['Acuerdo con el cliente sobre producto y condiciones de entrega','GP, CL'],['Plan simplificado: tareas, fechas y responsables','GP'],['Registro de requisitos y decisiones de construcción','AN, LT'],['Resultados de verificación del producto antes de la entrega','LT'],['Configuración entregada y registro de aceptación del cliente','GP, CL']],
'5-1-3':[['Cartera de proyectos con compromisos y fechas','Gestor de cartera'],['Plan de asignación de recursos entre proyectos','Gestor de cartera, GP'],['Registro de dependencias y riesgos compartidos','Gestor de cartera'],['Informe consolidado de seguimiento con prioridades decididas','Gestor de cartera'],['Registro de lecciones aprendidas reutilizables','GP, ET']],
'5-1-4':[['Matriz objetivos de la entidad → iniciativas de software','Dirección de la entidad'],['Evaluación de capacidades y recursos','Dirección de la entidad, GP'],['Registro de riesgos de continuidad del negocio','Dirección de la entidad'],['Plan de mejora basado en datos de proyectos','Dirección de la entidad, GP'],['Informe periódico de resultados de mejora','Dirección de la entidad']],
'5-3':[['Catálogo o descripción del servicio con alcance y destinatarios','Gestor del servicio'],['Acuerdo de nivel de servicio con compromisos y responsables','Gestor del servicio, cliente'],['Registro de solicitudes e incidencias con su estado','Equipo de servicio'],['Informe de cumplimiento frente a compromisos','Gestor del servicio'],['Registro de acciones de mejora y comunicaciones con el cliente','Gestor del servicio']],
'5-4':[['Lista de trabajo pendiente priorizada con los interesados','Responsable del producto, CL'],['Objetivo de la iteración y criterios de aceptación de cada elemento','Responsable del producto, ET'],['Registro de trazabilidad requisito → cambio → entrega','LT'],['Resultados de verificación de cada incremento antes de liberarlo','ET'],['Registro de retrospectiva con acciones de mejora','ET']],
'5-6-1':[['Descripción del sistema y de sus interesados principales','GP'],['Especificación de requisitos del sistema y restricciones','Ingeniero de sistemas, CL'],['Registro de interfaces entre elementos','Ingeniero de sistemas'],['Plan de verificación de elementos y del sistema','Ingeniero de sistemas'],['Configuración entregada con condiciones de entrega','GP, CL']],
'5-6-2':[['Plan del proyecto de sistemas con alcance acordado','GP, CL'],['Especificación de requisitos trazable a necesidades','Ingeniero de sistemas, CL'],['Documento de arquitectura e interfaces del sistema','Ingeniero de sistemas'],['Plan y resultados de integración, verificación y validación','Ingeniero de sistemas'],['Configuración del sistema entregada con documentación de uso','GP, Ingeniero de sistemas']],
};

const file=new URL('../seed/catalog.json',import.meta.url);
const catalog=JSON.parse(fs.readFileSync(file,'utf8'));
let changed=0;
for(const family of catalog.families)for(const norm of family.norms){
  if(norm.code==='5-1-2'){for(const item of norm.items){const v=BASIC[item.code];if(v){[item.expected_product,item.responsible_role]=v;changed++;}}}
  else{const list=OTHERS[norm.code];if(!list)continue;if(list.length!==norm.items.length)throw Error('Cantidad distinta en '+norm.code);norm.items.forEach((item,i)=>{[item.expected_product,item.responsible_role]=list[i];changed++;});}
}
fs.writeFileSync(file,JSON.stringify(catalog,null,2)+'\n');
console.log('Ítems actualizados:',changed);
