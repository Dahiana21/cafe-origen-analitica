console.time("Tiempo total del reporte")
const datos = require ("./datos");
const analitica = require ("./analitica");
const {generarVentas} = require ("./generador");
const ventanaDeslizante = require ("./ventanaDeslizante");
const catalogo = require ("./catalogo");
let ventas = datos;
const cantidad = Number(process.argv[2]);
if(process.argv[2] !== undefined){
   if (!Number.isInteger(cantidad) || cantidad <= 0){
    console.log("Debes ingresar una cantidad valida de ventas");
    process.exit(1);
   }

   ventas = generarVentas(cantidad);
}
console.log("*****************************");
console.log(" SECCION 1 - Resumen general ");
console.log("*****************************");
console.log("Se tienen", ventas.length, "ventas para analizar");
console.log("Agregamos versiones con métodos y funciones para agrupar y ordenar, ahora veamos los resultados.");
console.log("\n")
console.log("RESULTADOS ");
console.log("Cantidad de ventas: ",ventas.length);
console.log("Total vendido: ",analitica.formatoPesos(analitica.totalVendido(ventas)));
console.log("Total de unidades vendidas: ", analitica.unidadesVendidas(ventas));
console.log("La venta mayor fue: ",analitica.ventaMayor(ventas));
console.log("El promedio de ventas fue: ", analitica.ticketPromedio(ventas).toFixed(2));
console.log("La cantidad de ventas validas (Mayor a 0) son: ", analitica.ventaValida(ventas));
console.log("La venta que no tiene cantidades vendidas es: ", analitica.ventaInvalida(ventas));
console.log("\n")
console.log("*******************************");
console.log(" SECCION 2 - Ventas por ciudad ");
console.log("*******************************");
console.log("El total por cada ciudad es: ",analitica.totalPorCiudad(ventas));
console.log("\n")
console.log("***********************************");
console.log(" SECCION 3 - Unidades por producto ");
console.log("***********************************");
console.log("El total por cada producto es: ", analitica.unidadesPorProducto(ventas));
console.log("\n")
console.log("*******************");
console.log(" SECCION 4 - TOP 3 ");
console.log("*******************");
console.log ("El top de productos es: ", analitica.topProductosPorValor(ventas, 3));
console.log("\n")
console.log("*****************************");
console.log(" SECCION 5 - Dias con ventas ");
console.log("*****************************");
const fecha ="2026-09-01";
const ventasDelDia = analitica.ventasDelDia(ventas, fecha);

if (ventasDelDia.length === 0){
    console.log("No hubo ventas ese día", fecha);
} else {
    console.log("Cantidad de ventas de la fecha", fecha, ":", ventasDelDia.length);
}
console.log("\n")
console.log("*********************");
console.log(" SECCION 6 - Pruebas ");
console.log("*********************");
const pruebaCiudadRepetida = [
    {ciudad: "Bogota", cantidad: 1, precio: 100},
    {ciudad: "Bogota", cantidad: 1, precio:200}
];

console.log(analitica.totalPorCiudad(pruebaCiudadRepetida));

const ventasSinVentas = analitica.ventasDelDia(ventas,"2026-09-07");
console.log("Promedio del día sin ventas:", analitica.ticketPromedio(ventasSinVentas));
console.log("\n")
console.log("**********************************");
console.log(" SECCION 7 - Usuarios Recurrentes ");
console.log("**********************************");
console.log ("Los clientes recurrentes son: ", analitica.clientesRecurrentesSet(ventas).length);
console.log("\n")
console.log("******************************************");
console.log(" SECCION 8 - Producto estrella por ciudad ");
console.log("******************************************");
console.log("Los productos estrella por ciudad son: ", analitica.productoEstrellaPorCiudad(ventas));
console.log("\n")
console.log("**************************************");
console.log(" SECCION 9 - Combo de regalo sugerido ");
console.log("**************************************");
console.log("El combo de regalo sugerido es: ", catalogo.comboRegaloMap(catalogo.catalogo,87000));
console.log("\n")
console.log("********************************");
console.log(" SECCION 10 - Cliente para cupon ");
console.log("********************************");
console.log("El cliente para cupon es: ", analitica.primerCliente(ventas));
console.log("\n")
console.log("**************************************");
console.log(" SECCION 11 - Mejor semana ");
console.log("**************************************");
console.log("La mejor semana es: ", ventanaDeslizante.mejorSemana(ventanaDeslizante.ventasDiarias, 7 ));
console.timeEnd("Tiempo total del reporte");