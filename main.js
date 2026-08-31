// Simulador: Cajero Automático
const PIN_CORRECTO = "1234";
let intentos = 0;
let acceso = false;

// Autenticación del usuario
while (intentos < 3 && !acceso) {
    const ingreso = prompt("Ingresá la clave:");

    // CONDICIONAL dentro del bucle
    if (ingreso === PIN_CORRECTO) {
        acceso = true;
        alert("PIN correcto. Bienvenido a su Banca Online.");
    } else {
        intentos++;
        alert(`PIN incorrecto. Le quedan ${3 - intentos} intentos.`);
    }
}
// Resultado final al terminar el bucle de autentificacion
if (!acceso) {
    console.log("Cuenta bloqueda, superaste el limite de intentos");
}

// Menú de Operaciones
if (acceso) {
    let saldo = 1000;
    let continuar = true;

    do {
        const opcion = prompt(
            "Seleccione una opción:\n" +
            "1. Consultar saldo\n" +
            "2. Retirar dinero\n" +
            "3. Salir"
        );

        // SWITCH
        switch (opcion) {
            case "1":
                alert(`Su saldo actual es: $${saldo}`);
                console.log(`[Consulta] Saldo disponible: $${saldo}`);
                break;
            case "2":
                const retiro = parseFloat(prompt("Ingrese el monto a retirar:"));

                if (isNaN(retiro) || retiro <= 0) {
                    alert("Por favor ingrese un monto válido.");
                } else if (retiro > saldo) {
                    alert("Fondos insuficientes.");
                    console.log(`[Error] Intento de retiro ($${retiro}) supera el saldo.`);
                } else {
                    saldo -= retiro;
                    alert(`Retiro exitoso. Nuevo saldo: $${saldo}`);
                    console.log(`[Retiro] Retiró $${retiro}. Saldo restante: $${saldo}`);
                }
                break;

            case "3":
                continuar = false;
                alert("Gracias por usar nuestro cajero.");
                console.log("Sesión finalizada por el usuario.");
                break;

            default:
                alert("Opción no válida.");
                break;
        }

    } while (continuar);
}