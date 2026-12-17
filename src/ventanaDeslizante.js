
const catalogo = require("./catalogo");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];


function mejorSemanaBruta(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let mayor = 0;
    let inicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;

        for (let j = i; j < i + k; j++) {
            suma += dias[j];
        }

        if (suma > mayor) {
            mayor = suma;
            inicio = i;
        }
    }

    return {
        diaInicio: inicio + 1,
        total: mayor
    };
}


function mejorSemana(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let suma = 0;

    for (let i = 0; i < k; i++) {
        suma += dias[i];
    }

    let mayor = suma;
    let inicio = 0;

    for (let i = k; i < dias.length; i++) {
        suma = suma + dias[i] - dias[i - k];

        if (suma > mayor) {
            mayor = suma;
            inicio = i - k + 1;
        }
    }

    return {
        diaInicio: inicio + 1,
        total: mayor
    };
}


function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);

    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejorsuma = -1;
    let mejorpar = null;

    while (izquierda < derecha) {
        let suma = ordenados[izquierda].precio + ordenados[derecha].precio;

        if (suma <= presupuesto) {
            if (suma > mejorsuma) {
                mejorsuma = suma;
                mejorpar = [ordenados[izquierda], ordenados[derecha]];
            }

            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorpar;
}


if (require.main === module) {

    console.log("\n");
    console.log("Prueba con septiembre");

    const bruta = mejorSemanaBruta(ventasDiarias, 7);
    const ventana = mejorSemana(ventasDiarias, 7);

    console.log("Con fuerza bruta:", bruta);
    console.log("Con ventana deslizante:", ventana);

    if (bruta.diaInicio === ventana.diaInicio &&
        bruta.total === ventana.total) {
        console.log("Son iguales");
    } else {
        console.log("Son diferentes");
    }

    const diasGenerados = [];

    for (let i = 0; i < 100000; i++) {
        let venta = Math.floor(Math.random() * 1000) + 1;
        diasGenerados.push(venta);
    }

    console.log("Prueba con los 100000 dias");

    console.time("Fuerza bruta");
    const resultadoBruta = mejorSemanaBruta(diasGenerados, 7);
    console.timeEnd("Fuerza bruta");

    console.time("Ventana deslizante");
    const resultadoVentana = mejorSemana(diasGenerados, 7);
    console.timeEnd("Ventana deslizante");

    if (resultadoBruta.diaInicio === resultadoVentana.diaInicio &&
        resultadoBruta.total === resultadoVentana.total) {
        console.log("Son iguales");
    } else {
        console.log("Son diferentes");
    }

    console.log("Presupuesto 100000",
        parMasCercano(catalogo.catalogo, 100000));

    console.log("Presupuesto 140000",
        parMasCercano(catalogo.catalogo, 140000));

    console.log("Presupuesto 40000",
        parMasCercano(catalogo.catalogo, 40000));
}


module.exports = {
    mejorSemana,
    mejorSemanaBruta,
    parMasCercano,
    ventasDiarias
};
