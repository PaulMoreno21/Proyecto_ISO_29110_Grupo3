# Informe de pruebas — ISO-Guía 29110

## Resultados actuales

La validación actual terminó con **44/44 pruebas automatizadas aprobadas**, **5/5 recorridos E2E aprobados** y **10/10 comprobaciones del instalador Windows aprobadas**.

| Medida | Resultado | Criterio |
| --- | ---: | --- |
| Cobertura de líneas | 98,06 % | Informativa |
| Cobertura de ramas | 76,01 % | Meta interna: 80 %; aún no alcanzada |
| Cobertura de funciones | 84,24 % | Informativa |
| Ramas en `src/services/compliance.mjs` | 100 % | Cálculo de cumplimiento |

## Comandos y alcance

- `node --test --experimental-test-coverage tests/*.test.mjs`: 44 casos de unidad e integración para autenticación, roles, catálogo, evaluación, fórmula y estados, secuencia GP/IS, revisiones informativas, evidencias, reportes, persistencia, respaldo y restauración.
- `npm run test:e2e`: 5 recorridos con Playwright y Microsoft Edge. Cubren biblioteca y mapa, evaluación, permisos, teclado, vista móvil, paginación, guardado, evidencia y justificación de NA.
- `npm run test:installer:windows`: 10 comprobaciones del ZIP de Windows. Cubren instalación sin Node.js/npm en PATH, arranque, inicio de sesión, detención, actualización con persistencia, cambio de puerto y detección de paquete alterado.

La prueba móvil valida un viewport de 390 px sin desbordamiento horizontal. Las pruebas trabajan en directorios temporales y no utilizan la base personal del equipo.

## Interpretación y límites

La cobertura por ramas queda 3,99 puntos porcentuales por debajo de la meta interna de 80 %. El cálculo de cumplimiento tiene todas sus ramas recorridas, pero la cobertura de configuración, tablero y rutas administrativas es menor. La cobertura mide ejecución de código y no demuestra ausencia de defectos.

Los recorridos del navegador y la prueba del instalador se ejecutaron en el entorno de desarrollo Windows. La automatización del instalador no equivale a una instalación independiente del docente ni comprueba visualmente los accesos del menú Inicio y escritorio. El ensayo de rendimiento disponible es una medición previa; no se repitió en esta corrida. Los enlaces externos dependen de conectividad y no se validan en cada ejecución.

La aplicación es una herramienta académica de autoevaluación. Estas pruebas no son una auditoría de conformidad ni otorgan certificación ISO.

## Archivos relacionados

- Fuente TeX: `docs/informe_pruebas.tex`.
- PDF entregable: `entregables/informe_pruebas.pdf`.
- Casos automatizados: `tests/`.
- Matriz de requisitos: `docs/01_matriz_trazabilidad.md`.
- Evidencia del instalador: `evidencias/prueba_instalador_windows.md` y `evidencias/prueba_instalador_windows.json`.
