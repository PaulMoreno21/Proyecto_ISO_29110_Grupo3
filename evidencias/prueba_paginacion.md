# Paginación y conservación del ámbito

Se añadieron páginas a biblioteca, organizaciones y proyectos, fichas de normas, listas de verificación, tablero (normas y brechas por separado), historial, comparación y listas administrativas. Los indicadores, selectores de comparación y exportaciones conservan el conjunto completo de datos. Los filtros y las otras páginas del tablero se conservan en los enlaces de navegación.

La selección de ámbito regresa a la pantalla y página de origen, validando que el destino sea interno. El navegador conserva la posición de desplazamiento al enviar ese formulario. Los enlaces a ítems, incluidas brechas y respuestas con evidencias, incluyen el identificador para abrir automáticamente la página correcta. Las tareas se presentan en el orden de sus apartados.

Verificación ejecutada: `npm test` aprobó 37 pruebas y `npm run test:e2e` aprobó tres recorridos en navegador. Se probaron páginas fuera de rango, filtros, enlaces a ítems fuera de la primera página, totales completos, rechazo de destinos externos, permanencia en la ficha al cambiar ámbito, guardado y recarga de respuestas en páginas posteriores, evidencias y navegación administrativa. La captura real del recorrido automatizado se encuentra en `artifacts/test-results/paginacion_evaluacion.png`.

Se respaldó el código de la instalación local en LocalAppData, se copiaron los archivos actualizados y se inició en http://127.0.0.1:3800. No se modificaron la configuración instalada ni los archivos de datos. La validación HTTP local confirmó nueve tarjetas en biblioteca, quince filas administrativas en la segunda página y regreso a `/scopes?page=1` después de seleccionar ámbito.

Se actualizaron README y manual de usuario editable y PDF. No se reconstruyó el instalador: la versión que se distribuya debe generarse desde el código actualizado.

## Ajuste posterior: filas compactas

Las evaluaciones ahora muestran 15 ítems por página (cinco páginas para las 67 tareas), con respuesta visible y detalles y evidencias desplegables. Se compactaron los indicadores y el resumen por proceso. Los enunciados completos y las fuentes permanecen accesibles en el detalle. NA sin justificación abre el formulario; los errores de campos obligatorios también lo abren para permitir corregirlos.

Se ejecutaron las tres pruebas de paginación y cuatro recorridos de navegador, todos aprobados. Se comprobó que una fila de escritorio mide menos de 160 píxeles, que las observaciones NA persisten y que no aparece desplazamiento horizontal en 390 píxeles de ancho. Las capturas a 1440 píxeles de ancho pasaron de 5152 píxeles de altura con ocho ítems a 2566 con quince; son capturas de páginas de demostración con conjuntos distintos de tareas, no una comparación controlada de rendimiento. La captura actual sigue en `artifacts/test-results/paginacion_evaluacion.png`.

Posteriormente se reconstruyó `entregables/ISO-Guia-29110-Windows-x64.zip` con estos cambios y la selección automática de puerto. La verificación del paquete aprobó diez comprobaciones; los detalles y el SHA-256 están en `prueba_instalador_windows.json`. Esta reconstrucción sustituye el pendiente de empaquetado indicado en los registros anteriores.

## Evidencias disponibles después de responder

Se añadió un formulario de evidencia inicialmente oculto para ítems editables sin respuesta. Al confirmar el servidor el primer guardado, el navegador actualiza la versión de escritura y muestra y abre ese formulario. No se recarga ni se reemplaza la página para habilitarlo. Si el guardado falla, no se habilita. Se conserva la autorización del servidor y las validaciones de archivos y enlaces.

Los cinco recorridos de navegador pasaron. El nuevo caso verifica que los campos de archivo y enlace aparecen después de marcar Cumple, que no hay navegación antes de adjuntar y que se puede subir un archivo de texto ficticio inmediatamente. Se actualizó el manual de usuario editable y PDF y se reconstruyó el ZIP. También se aplicó el código a la instalación local con respaldo previo y sin modificar los datos.

## Revisión de usabilidad y medición de rendimiento (15-dic-2026)

Con la lista paginada se repitió npm run test:performance con 300 ítems, 20 ámbitos, 200 evaluaciones y cinco sesiones: la lista dio una mediana de 481,17 ms y un máximo de 558,53 ms, frente a 2296,62 ms antes de paginar. Con esto se cerró DEF-13 (docs/mediciones/rendimiento_lista_300_paginada.json).

En la misma revisión la biblioteca pasó a mostrar 6 documentos por página (tres páginas para las 14 partes), para reducir el desplazamiento, y el resumen «Mostrando…» solo aparece cuando hay más de una página. La comparación de evaluaciones ahora resalta los ítems que mejoraron o empeoraron y tiene el botón «Ver solo los cambios». El detalle está en docs/informe_pruebas.md, sección «Revisión de usabilidad».
