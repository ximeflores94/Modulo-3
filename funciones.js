console.log("Script cargado");

function iniciar() {
    let opciones = ["Calcular", "Historial", "Salir"];
    let opcion = "";
    let historial = [];

    function menu(opciones) {
        return prompt(
            "MENÚ\n" +
            "1)" + opciones[0] + "\n" +
            "2)" + opciones[1] + "\n" +
            "3)" + opciones[2] + "\n" +
            "Elige una opción:"
        );
    }

    while (opcion !== "3") {
        opcion = menu(opciones);


        if (opcion === "1") {
            let x = Number(prompt("Ingrese número"));
            let y = Number(prompt("Ingrese número"));
            let operador = prompt("Ingrese operador numérico");
            let resultado = calcular(x, y, operador);

            if (resultado === null) {
                alert("Operación inválida")
            } else {
                alert("El resultado es " + resultado);
                guardarOperador(x, y, operador, resultado);
            }

        } else if (opcion === "2") {
            mostrarHistorial();
        }

        else if (opcion === "3") {
            alert("Saliendo...");
        } else {
            alert("Opción inválida");
        }
    }

    function sumar(x, y) {
        return x + y;
    }

    function restar(x, y) {
        return x - y;
    }

    function multiplicar(x, y) {
        return x * y;
    }

    function dividir(x, y) {
        if (y === 0) {
            return null;
        } else {
            return x / y;
        }
    }

    function calcular(x, y, operador) {
        switch (operador) {
            case "+": return sumar(x, y);
            case "-": return restar(x, y);
            case "*": return multiplicar(x, y);
            case "/": return dividir(x, y);
            default: return null;
        }
    }

    function guardarOperador(x, y, operador, resultado) {
        console.log("Guardando operación...");

        let operacion = {
            num1: x,
            num2: y,
            operador: operador,
            resultado: resultado
        };

        historial.push(operacion);

        console.log("Historial ahora tiene:", historial.length);
        console.log("-------Historial-------")
        console.table(historial);
    }

    function mostrarHistorial() {
        if (historial.length === 0) {
            alert("Historial vacío");
            return;
        }

        console.log(historial);
        
        alert("Historial mostrado en consola (F12)");

            historial.forEach(function (op, index) {
                console.log(
                    (index + 1) + ")" +
                    op.num1 + " " +
                    op.operador + " " +
                    op.num2 + " = " +
                    op.resultado
                );
            });
    }
}

iniciar();