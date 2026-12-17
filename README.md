# Café Origen - Motor analitica de ventas

## Descripción del proyecto

Café Origen es un proyecto desarrollado con JavaScript y Node.js que permite analizar las ventas.

El sistema calcula indicadores comerciales, identifica clientes recurrentes, agrupa ventas por ciudad y producto, recomienda combos de regalo y encuentra los dias consecutivos con mayores ventas.

También se implementaron optimizaciones utilizando Set, Map, Ventana deslizante y dos punteros.

## Requisitos

- Tener instalado Node.js.
- Tener acceso a una terminal.
- Contar con los archivos del proyecto.

## Como ejecutar el proyecto
```bash
node src/reporte.js
```

Este comando utiliza las 12 ventas originales del Dia 1.

### Ejecutar con 10.000 ventas generadas
```bash
node src/reporte.js 10000
```

### Ejecutar cin 100.000 ventas generadas
```bash
node src/reporte.js 100000
```

Cuando se ingresa una cantidad, el programa genera las ventas aleatoriamente y ejecuta el reporte con esos datos.

## ¿Que preguntas responde el sistema?

1. ¿Cuanto dinero se ha vendido?
2. ¿Cuantas unidades se vendieron?
3. ¿Cuál fue la venta de mayor valor?
4. ¿Cuál es el promedio de las ventas?
5. ¿Cuánto se vendió en cada ciudad?
6. ¿Cuántas unidades se vendieron por producto?
7. ¿Cuáles son los tres productos que más dinero generan?
8. ¿Cuántas ventas se realizaron en una fecha?
9. ¿Cuántos clientes compraron más de una vez?
10. ¿Cuál es el producto estrella de cada ciudad?
11. ¿Qué dos productos forman un combo de regalo?
12. ¿Cuál es el primer cliente que realizó una sola compra?
13. ¿Cuáles fueron los siete días consecutivos con mayores ventas?
14. ¿Qué dos productos se acercan más a un presupuesto sin superarlo?

## Estructura del proyecto

```text
cafe-origen-analitica/
│
├── src/
│   ├── datos.js
│   ├── analitica.js
│   ├── generador.js
|   |__ explorar.js
│   ├── catalogo.js
│   ├── ventanaDeslizante.js
│   ├── reporte.js
│   ├── verificar.js
│   └── medir.js
│__ bitacora.md
├── README.md
└── RENDIMIENTO.md
```

## Descripción de los archivos

| Archivo | Función |
|---|---|
| datos.js | Contiene las 12 ventas originales. |
| analitica.js | Contiene los indicadores y funciones de análisis. |
| generador.js | Genera ventas de prueba y contiene funciones instrumentadas. |
| catalogo.js | Contiene los productos y las funciones de combos de regalo. |
| ventanaDeslizante.js | Contiene las funciones de ventana deslizante y dos punteros. |
| reporte.js | Muestra los resultados del análisis comercial. |
| verificar.js | Verifica que las funciones devuelvan resultados correctos. |
| medir.js | Permite realizar pruebas de rendimiento. |
| RENDIMIENTO.md | Documenta complejidades, tiempos, riesgos y optimizaciones. |

## Técnicas de optimización utilizadas

### Set

Se utiliza para identificar clientes recurrentes sin realizar comparaciones repetidas mediante ciclos anidados.

### Map

Se utiliza para contar compras, almacenar información y buscar productos cuyos precios completen un presupuesto.

### Ventana deslizante

Permite encontrar los días consecutivos con mayores ventas sin volver a sumar todos los valores de cada ventana.

### Dos punteros

Permite encontrar dos productos cuya suma sea la mayor posible sin superar un presupuesto.

## Rendimiento del reporte

Se midió el tiempo total de ejecución de la versión v1.0.

| Cantidad de ventas | Tiempo total |
|---|---:|
| 10.000 | 79,975 ms |
| 100.000 | 242,85 ms |

Estos resultados corresponden a las mediciones realizadas durante las pruebas.

Los tiempos pueden variar según el equipo y los datos generados.

# Cierre de la semana – MiniRetos 9 al 12

## MiniReto 9 – Optimización de clientes recurrentes
Se hizo clientes recurrentes usando set, tambien se creo la funcion compras por cliente usando map y se compararon las diferentes versiones que tenia de estas funciones usando diferentes cantidades de datos.
### Estrategia de optimización
Se implementaron versiones utilizando `Set` y `Map` para evitar comparaciones repetidas.

- `clientesRecurrentesSet()` guarda los clientes vistos y recurrentes.
- `clientesRecurrentesMap()` utiliza conteos para identificar clientes repetidos.
- `comprasPorCliente()` cuenta las compras realizadas por cada cliente.

La complejidad temporal promedio pasó de O(n²) a O(n).
### Resultados
| Ventas | Original | Set | Map |
|---|---:|---:|---:|
| 1.000 | 3,487 ms | 0,229 ms | 0,381 ms |
| 10.000 | 621,02 ms | 2,410 ms | 1,782 ms |
| 100.000 | 47,803 s | 10,544 ms | 6,471 ms |

## MiniReto 10 – Catálogo y búsqueda de productos
Se creo el nuevo catalogo y se creo la funcion combo regalo utilizando diferentes versiones para ver cual era mas optimizada, tambien se creo la funcion producto estrella pro ciudad y el primer cliente, todo esto usando map para que fueran mas optimizadas.
### Estrategia de optimización
La versión original de `comboRegalo()` utilizaba dos ciclos anidados para encontrar dos productos que sumaran exactamente un presupuesto.

Se implementó `comboRegaloMap()` para almacenar precios y buscar rápidamente el valor complementario.

La complejidad temporal promedio pasó de O(n²) a O(n).

También se utilizó `Map` para identificar el producto más frecuente por ciudad y encontrar el primer cliente que realizó una sola compra.

## MiniReto 11 – Ventana deslizante y dos punteros
Se creo una ventana deslizante para crear la funcion mejor semana y la funcioin par mas cercano usando dos punteros, se probo con diferentes cantidades de datos para ver su optimizacion y resultados.
### Estrategia de optimización
La función `mejorSemanaBruta()` utiliza ciclos anidados para calcular la suma de cada grupo de días consecutivos.

Se implementó `mejorSemana()` utilizando ventana deslizante, donde se resta el valor que sale y se suma el nuevo valor que entra.

Esto permite reducir la complejidad temporal de O(n × k) a O(n).

También se implementó `parMasCercano()` con dos punteros sobre un catálogo ordenado para encontrar dos productos cuya suma fuera la mayor posible sin superar el presupuesto.
### Resultados
Con los datos de septiembre, la mejor semana comenzó el día 24 y tuvo un total de 3.670, equivalente a $3.670.000 COP.

La función `parMasCercano()` devolvió:

| Presupuesto | Resultado |
|---|---|
| $100.000 | Combinación de $97.000 |
| $140.000 | Combinación de $140.000 |
| $40.000 | Sin solución (`null`) |

## MiniReto 12 – Integración del reporte final
Se actualizo todo el reporte agregando las funciones faltantes, probando con diferentes datos y se actualizo la bitacora.
### Estrategia de optimización
Se agregó la posibilidad de ejecutar el reporte con las 12 ventas originales o con una cantidad de ventas generadas desde la terminal.

También se reemplazó la función original de clientes recurrentes por `clientesRecurrentesSet()` para mejorar el rendimiento con grandes cantidades de ventas.

Se organizaron las pruebas de los archivos para evitar impresiones innecesarias al ejecutar el reporte.
### Resultados de rendimiento
| Versión | 10.000 ventas | 100.000 ventas |
|---|---:|---:|
| v0.1 | Pendiente | Pendiente |
| v1.0 | 79,975 ms | 242,85 ms |

Finalmente, se actualizó `RENDIMIENTO.md` con las complejidades de las funciones nuevas y se documentó el producto en `README.md`.