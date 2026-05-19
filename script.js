function iniciarSistema() {
    manejarMenu(registrarNotas(1, pedirCantidad(), []));
}

function pedirCantidad() {
    const cant = parseInt(prompt("Cantidad de estudiantes (Máx. 50):"));
    
    // Validación con if/else para limitar a máximo 50 estudiantes
    if (isNaN(cant) || cant <= 0 || cant > 50) {
        alert("Error: El grupo no puede superar los 50 estudiantes. Intente de nuevo.");
        return pedirCantidad(); // Reinicia de forma recursiva
    } else {
        return cant;
    }
}

function registrarNotas(idx, total, notas) {
    if (idx > total) {
        return notas;
    }

    const nota = parseFloat(prompt(`Nota estudiante ${idx} (0-20):`));
    
    if (isNaN(nota) || nota < 0 || nota > 20) {
        alert("Error: Rango inválido.");
        return registrarNotas(idx, total, notas);
    }
    
    if (nota < 8) {
        const confirmar = confirm(`Nota ${nota} menor a 8. ¿Guardar?`);
        if (!confirmar) {
            return registrarNotas(idx, total, notas);
        }
    }
    
    notas.push(nota);
    return registrarNotas(idx + 1, total, notas);
}

function manejarMenu(notas) {
    const op = prompt("1.Promedio | 2.Extremos | 3.Categorías | 4.Salir");
    const len = notas.length;
    
    if (op === "4" || !op) {
        alert("Saliendo.");
        return;
    }

    const promedio = (notas.reduce((a, b) => a + b, 0) / len).toFixed(2);
    const desap = notas.filter(n => n <= 10).length;
    const reg = notas.filter(n => n >= 11 && n <= 14).length;
    const buen = notas.filter(n => n >= 15 && n <= 17).length;
    const exc = notas.filter(n => n >= 18 && n <= 20).length;

    switch (op) {
        case "1": 
            alert(`Promedio General: ${promedio}`); 
            break;
        case "2": 
            alert(`Máxima: ${Math.max(...notas)}\nMínima: ${Math.min(...notas)}`); 
            break;
        case "3":
            document.getElementById("result").innerHTML = `
                <h3>Reporte</h3>
                <p>Aprobados: ${((len - desap) / len * 100).toFixed(1)}% | Desaprobados: ${(desap / len * 100).toFixed(1)}%</p>
                <p>Desaprobados (0-10): ${desap} | Regular (11-14): ${reg} | Bueno (15-17): ${buen} | Excelente (18-20): ${exc}</p>`;
            break;
        default: 
            alert("Opción inválida.");
    }
    return manejarMenu(notas);
}