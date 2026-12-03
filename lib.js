function inicializar_datos(){
    atletas = [
        new Atleta(158, "Paco Díaz Jiménez", "Sub-16", "100 metros", 19, 35.53),
        new Atleta(235, "Susana López Santos", "Sub-18", "400 metros", 24, 43.23),
        new Atleta(143, "Carlos García Pérez", "Sub-20", "1.500 metros", 32, 82.25),
        new Atleta(484, "María Fernández Ruiz", "Máster", "Maratón", 26, 46.24),
        new Atleta(521, "Antonio Martínez Romero", "Senior", "Salto de longitud", 38, 59.22)
    ];
}

function imprimir_tabla(atletas){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);

        Object.values(atleta).forEach(dato =>  {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        }); 

    });
}

function filtrar_atletas(atletas){
    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));
    imprimir_tabla(filtro);
    if(filtro.length == 0){
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

function vaciar_tabla(){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

function mostrar_atletas(atletas){
    imprimir_tabla(atletas);
}

function total_estadisticas(atletas){
    let totalEdades = atletas.map(atleta => atleta.edad).reduce((edad,acum)=>acum+edad);
    let atletasOrdenados = atletas.sort((a1, a2)=>a1.edad - a2.edad);
    let nombreMayorEdad = atletasOrdenados[atletasOrdenados.length -1].nombre;
    let edadMayorEdad = atletasOrdenados[atletasOrdenados.length -1].edad;
    let nombreMenorEdad = atletasOrdenados[0].nombre;
    let edadMenorEdad = atletasOrdenados[0].edad;
    let mensaje = `La edad media de los atletas es ${Math.round(totalEdades/atletas.length)} años,
                    el atleta con mayor edad es ${nombreMayorEdad} (${edadMayorEdad} años) y
                    el atleta con menor edad es ${nombreMenorEdad} (${edadMenorEdad} años).`;
    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.textContent = mensaje;
}

function inscribir_atleta(atletas){
    let dorsal = parseInt(window.prompt("Introduce el Dorsal: "));
    let nombre = window.prompt("Introduce el Nombre: ");
    let categoria = window.prompt("Introduce la Categoría: ");
    let especialidad = window.prompt("Introduce la Especialidad: ");
    let edad = parseInt(window.prompt("Introduce la Edad: "));
    let mejor_marca = parseInt(window.prompt("Introduce la Mejor marca (Segundos): "));

    let atletaNuevo = new Atleta(dorsal, nombre, categoria, especialidad, edad, mejor_marca);
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);

}

function dar_de_baja(atletas){
    let dorsal = window.prompt("Introduce el Dorsal: ");
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

function ordenar(atletas){
    atletas.sort((a1, a2)=> a1.nombre.localeCompare(a2.nombre));
    imprimir_tabla(atletas);
    
}
