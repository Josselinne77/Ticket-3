function calcular() {
    try {
        let purchase = document.getElementById("purchase").value;
        let hasCoupon = document.getElementById("coupon").checked;

        // Validación: vacío
        if (purchase === "") {
            throw new Error("Debe ingresar un valor");
        }

        purchase = Number(purchase);

        // Validación: no número
        if (isNaN(purchase)) {
            throw new Error("Debe ingresar un número válido");
        }

        // Validación: negativo o cero
        if (purchase <= 0) {
            throw new Error("La compra debe ser mayor a 0");
        }

        // Validación: monto muy alto
        if (purchase > 10000) {
            throw new Error("Monto demasiado alto");
        }

        // Validación: cupón inválido
        if (purchase < 10 && hasCoupon) {
            throw new Error("No se permite cupón en compras menores a $10");
        }

        let final = purchase;

        // Descuentos
        if (purchase > 100) {
            final *= 0.8;
        } else if (purchase > 50) {
            final *= 0.9;
        }

        // Cupón adicional
        if (hasCoupon) {
            final *= 0.9;
        }

        // Validación final
        if (final <= 0) {
            throw new Error("Error en el cálculo");
        }

        document.getElementById("res").innerText =
            "Precio final: $" + final.toFixed(2);

    } catch (error) {
        document.getElementById("res").innerText =
            "Error: " + error.message;
    }
}