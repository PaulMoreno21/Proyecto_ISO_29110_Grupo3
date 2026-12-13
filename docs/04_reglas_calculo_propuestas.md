# Reglas de cálculo confirmadas como base de revisión

Estado: **aprobado por el usuario para revisión Goldfish**, mediante «si esta bien» en respuesta a la confirmación del alcance y cálculo. Este documento es una especificación verificable; sus ejemplos son resultados esperados calculados, no resultados de pruebas ejecutadas.

## Fórmula y dominio

Fuente principal: guía de actividad, pp. 6–7, fórmula y Tabla 4.

`porcentaje = 100 × (C + 0,5 × P) / (T − NA)`

T es el número total de ítems de la versión de la norma incluida en la evaluación. C significa Cumple; P, Cumple parcialmente; NC, No cumple; y NA, No aplica. Estas categorías cuentan respuestas guardadas, como máximo una por ítem y evaluación. Los ítems sin respuesta permanecen en T y no suman al numerador; no equivalen a NC ni a NA. NC aporta cero. NA se excluye del denominador. Las cantidades deben ser enteras no negativas y su suma no debe exceder T. Rechazar respuestas ajenas a los ítems de la evaluación, valores desconocidos y duplicados.

No cambiar T para contar solamente lo respondido: con diez ítems y uno C, el resultado es 10 %, no 100 %. Mostrar adicionalmente cobertura de revisión: respuestas guardadas / T. Mantener la cobertura separada del cumplimiento.

## Orden de clasificación

1. T = 0: porcentaje no calculable y estado «Sin ítems».
2. T > 0 sin respuestas: 0 % y «No iniciado».
3. NA = T: porcentaje no calculable y «No aplica»; cobertura de revisión 100 %.
4. Cualquier otra evaluación con al menos una respuesta: aplicar fórmula y clasificar por intervalos continuos.

| Porcentaje exacto | Estado propuesto |
| --- | --- |
| 0 ≤ p < 40 | En inicio |
| 40 ≤ p < 80 | En progreso |
| 80 ≤ p < 100 | Casi conforme |
| p = 100 con evidencia registrada para cada C aplicable | Conforme |
| p = 100 con algún C sin evidencia | Pendiente de evidencias |

La condición de evidencia no modifica el porcentaje. Se permite guardar C antes de adjuntar evidencia para conservar el recorrido breve de respuesta. El tablero mostrará el problema y la exportación mantendrá la misma advertencia. La existencia de un archivo o enlace es una condición documental: el sistema no puede afirmar por sí mismo que el contenido prueba cumplimiento real. Mostrar que la verificación de suficiencia requiere revisión humana y que una autoevaluación no es una certificación.

Guardar una justificación para NA y mostrarla para revisión. No convertir NA en C ni en una declaración automática de conformidad.

## Precisión

Clasificar con el resultado sin redondear. Para comparar con 40, 80 y 100 se puede utilizar la relación exacta de conteos enteros, evitando que una aproximación binaria cambie el estado. Redondear solamente la representación, normalmente a dos decimales. Si el redondeo ocultaría una diferencia con un límite, mostrar precisión adicional o una indicación explícita: un resultado menor que 100 nunca debe presentarse únicamente como «100 %».

## Agregación y comparación

Para un proceso, filtrar los ítems de ese proceso y aplicar la misma fórmula. Si no hay proceso aplicable, no inventar uno: utilizar la estructura de apartados de esa parte.

Para la organización y familia seleccionadas, incluir únicamente la evaluación más reciente de cada norma activa, con fecha de creación y un identificador ordenable para resolver empates. Sumar conteos antes de calcular, sin promediar los porcentajes individuales. Mostrar en el tablero cuáles evaluaciones se incluyeron. No contar dos evaluaciones de la misma norma como si fueran dos normas.

Las normas sin evaluación se muestran como «Sin evaluación», fuera del porcentaje y dentro de una cobertura separada de normas con evaluación / normas activas. Sin evaluaciones, porcentaje global no calculable. Si todas son NA, no calculable y «No aplica». Esto evita presentar el avance sobre una muestra pequeña como revisión completa del catálogo.

Conservar historial y versión de ítems. Comparar fechas y advertir diferencias de alcance o de denominadores; no atribuir una variación de porcentaje a mejora de prácticas si se cambiaron los ítems.

## Casos de aceptación previstos

En las filas de 100 %, «evidencia completa» significa una referencia de evidencia por cada C aplicable. La suficiencia real de la evidencia requiere revisión humana.

| Caso | T | C | P | NC | NA | Sin respuesta | Resultado esperado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Catálogo sin ítems | 0 | 0 | 0 | 0 | 0 | 0 | Sin porcentaje; Sin ítems. |
| No se ha revisado | 4 | 0 | 0 | 0 | 0 | 4 | 0 %; No iniciado; cobertura 0 %. |
| Cero revisado | 4 | 0 | 0 | 4 | 0 | 0 | 0 %; En inicio; cobertura 100 %. |
| Revisión parcial con NC | 4 | 0 | 0 | 1 | 0 | 3 | 0 %; En inicio; cobertura 25 %. |
| Solo algunos NA | 4 | 0 | 0 | 0 | 2 | 2 | 0 %; En inicio; cobertura 50 %. |
| Todos NA | 4 | 0 | 0 | 0 | 4 | 0 | Sin porcentaje; No aplica; cobertura 100 %. |
| T incluye no respondidos | 10 | 1 | 0 | 0 | 0 | 9 | 10 %; En inicio. |
| Un parcial | 100 | 0 | 1 | 99 | 0 | 0 | 0,5 %; En inicio. |
| Debajo de 40 | 200 | 79 | 0 | 121 | 0 | 0 | 39,5 %; En inicio. |
| Límite 40 | 5 | 2 | 0 | 3 | 0 | 0 | 40 %; En progreso. |
| Debajo de 80 | 200 | 159 | 0 | 41 | 0 | 0 | 79,5 %; En progreso. |
| Límite 80 | 5 | 4 | 0 | 1 | 0 | 0 | 80 %; Casi conforme. |
| Debajo de 100 | 200 | 199 | 0 | 1 | 0 | 0 | 99,5 %; Casi conforme. |
| Cumplimiento con evidencia completa | 4 | 4 | 0 | 0 | 0 | 0 | 100 %; Conforme; autoevaluación académica. |
| Cumplimiento sin evidencia completa | 4 | 4 | 0 | 0 | 0 | 0 | 100 %; Pendiente de evidencias. |
| Excluir NA | 4 | 2 | 0 | 0 | 2 | 0 | 100 %; Conforme solo con evidencia completa de los dos C. |
| Mezcla de C y P | 4 | 2 | 2 | 0 | 0 | 0 | 75 %; En progreso. |
| Conteos imposibles | 4 | 3 | 2 | 0 | 0 | — | Rechazo de datos; no calcular. |

Caso de agregación: una norma con T=2, C=2 y otra con T=8, NC=8 producen 20 % global, no el promedio simple de 50 %. Si existe una tercera norma sin evaluación, la cobertura del catálogo es 2/3 y su ausencia debe ser visible. Con ambas evaluaciones sin respuestas, el porcentaje agregado es 0 % y «No iniciado»; con alguna respuesta y 0 %, «En inicio».

## Aprobación del usuario

Estas reglas cubren D-03 a D-08 del registro de decisiones. El usuario las aprobó expresamente junto con el alcance y autorizó iniciar revisión Goldfish. La autorización previa «continuar sin problema» no se usó como aprobación tácita. El diseño y cualquier cambio sustancial que surja de la revisión requieren sus correspondientes acuerdos.
