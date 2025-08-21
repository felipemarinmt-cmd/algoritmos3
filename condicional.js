//Suponga que un individuo desea invertir su capital 
// en un banco y desea saber cuánto dinero ganará después de un mes si el banco paga a razón de 2% mensual.//

let capital = 1000000; 
let interes = 2; 
let meses = 1; 
let ganancia = 0;

let interesGanado = (capital * interes / 100) * meses;

if ("si el banco paga la razon mensual de 2%") {
    ganancia = interesGanado;
} else {
    ganancia = 0;
}

console.log("la ganancia obtenida es; " + ganancia);
   console.log("el capital total es; " + (capital + ganancia));

   //Leer un número e imprimir un mensaje en caso que sea par

   let numero = 3;
    if (numero % 2 == 0) {
         console.log(" el numero es par");
    }
    else {
           console.log(" el numero es impar");
    }

    //Elabore un algoritmo que lea un número y si este es mayor o igual a 10 devuelva el triple de este.

    let nume = 21;
    let resultado = 0;
    if (nume >= 10) {
             resultado = nume * 3;
            console.log("el resultado es; " + resultado);
    }
     else {
            console.log ("el numero es menor a 10");
     }

     //Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. Determinar cuánto pagará, con IVA incluido (19%), un cliente si la compra cumple con esta condición.

        let costo = 2000000;
        let descuento = 10;
        let iva = 19;
        let totalapagar = 0;
    
        if ( costo >= 2000000) {
            let descuentoaplicado = (costo * descuento / 100);
            let subtotal = costo - descuentoaplicado;
            let ivaaplicado = (subtotal * iva / 100);
            totalapagar = subtotal + ivaaplicado;
             
            console.log (" el total a pagar es; " + totalapagar);

        }

        //Realizar un algoritmo que lea dos números e imprima la suma de los 2, en caso que el primero sea mayor al segundo

         let number1 = 20;
         let number2 = 12;
         let suma = 0;

            if (number1 > number2) {
                  suma = number1 + number2;
                    console.log( " la suma es; " + suma);   
            }
            else { 
                console.log (" el primer numero no es mayor al segundo");
            }

            //En un almacén se hace un 20% de descuento a los clientes cuya compra sea superior a $100.000. ¿Cuánto deberá pagar cada cliente?

            let compra = 150000;
            let descuentoAlmacen = 20;
            let compratotal = 0;

            if ( compra > 100000) {
                let descuentoAplicado = ( compra * descuentoAlmacen / 100);
                compratotal = compra - descuentoAplicado;
                console.log(" el total a pagar es; " + compratotal);
            }

            else {
                console.log (" La compra no supera los 100.000");
            }

            //Calcular el salario de un empleado, teniendo en cuenta que si el salario bruto es superior a $2.000.000, debe hacerse una retención del 10%.

            let salarioBruto = 3000000;
            let retencion = 10;
            let salarioNeto = 0;

            if (salarioBruto > 2000000) {
                let retencionAplicada = (salarioBruto * retencion / 100);
                salarioNeto = salarioBruto - retencionAplicada;
                console.log(" El salario neto es; " + salarioNeto);
            }
            else {
                salarioNeto = salarioBruto;
                console.log(" El salario neto es; " + salarioNeto);
            }

            //Leer un número e imprimir un mensaje en caso que sea múltiplo de 5.

            let numeroMultiplo = 22;

            if (numeroMultiplo % 5 == 0) {
                console.log(" El numero es multiplo de 5"); 
            }

            else {
                console.log(" El numero no es multiplo de 5");  
            }

            //Leer la edad de una persona e imprimir un mensaje en caso que sea mayor de edad.

            let edad = 10; 
            let mensajeEdad = "la persona es mayor de edad";

            if (edad >= 18) {
                console.log(mensajeEdad);
            }

            else {
                console.log("la persona es menor de edad");  
            }

            //Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. Determinar cuánto pagará, con IVA incluido (19%), un cliente cualquiera por la compra de una computadora.

            let costoComputadora = 2000000;
            let descuentoComputadora = 10;
            let ivaComputadora = 19;    
            let totalPagoComputadora = 0;

            if (costoComputadora >= 1000000) {
                let descuentoAplicadoComputadora = (costoComputadora * descuentoComputadora / 100);
                let subtotalComputadora = costoComputadora - descuentoAplicadoComputadora;
                let ivaAplicadoComputadora = (subtotalComputadora * ivaComputadora / 100);
                totalPagoComputadora = subtotalComputadora + ivaAplicadoComputadora;

                console.log(" El total a pagar por la computadora es; " + totalPagoComputadora);
            }

            else {
                console.log(" El costo de la computadora no supera el millón, no hay descuento.");
            }

            //Hacer un algoritmo que imprima el nombre de un artículo, clave, precio original y su precio con descuento. El descuento lo hace en base a la clave, si la clave es 01 el descuento es del 10% y si la clave es 02 el descuento es del 20% (solo existen dos claves).

            let articulo = "computador";
            let clave = "01"; // Puede ser "01" o "02"
            let precioOriginal = 1500000;
            let descuentoArticulo = 10;
            let precioConDescuento = 0;

            if (clave === "01") {
                descuentoArticulo = 10;
            }   
            else if (clave === "02") {
                descuentoArticulo = 20;
            } else {
                console.log("Clave no válida");
            }
            let descuentoAplicadoArticulo = (precioOriginal * descuentoArticulo / 100);
            precioConDescuento = precioOriginal - descuentoAplicadoArticulo;
            console.log("Artículo: " + articulo);
            console.log("Clave: " + clave);
            console.log("Precio Original: " + precioOriginal);
            console.log("Precio con Descuento: " + precioConDescuento);

            //Hacer un algoritmo que calcule el total a pagar por la compra de camisas. Si se compran tres camisas o más se aplica un descuento del 20% sobre el total de la compra y si son menos de tres camisas un descuento del 10%

            let preciocamisa = 70000;
            let cantidadcamisas = 5;
            let totalcompra = 0;
            let descuentoCamisas = 0;
            let totalapagarCamisas = 0;
            totalcompra = preciocamisa * cantidadcamisas;
            if (cantidadcamisas >= 3) {
                descuentoCamisas = 20;
            }
            else {
                descuentoCamisas = 10;
            }
            let descuentoAplicadoCamisas = (totalcompra * descuentoCamisas / 100);
            totalapagarCamisas = totalcompra - descuentoAplicadoCamisas;
            console.log(" El total a pagar por las camisas es; " + totalapagarCamisas);

            
