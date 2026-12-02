
import { Tarea } from "./Tarea";


// =====================================================
// FUNCIONES PURAS: LOGICA DE NEGOCIO
// =====================================================

// FILTRAR TAREAS POR ESTADO
export function FiltrarTareas(tareas: Tarea[], estado: string): Tarea[] {
    return estado === "Todas"
        ? [...tareas]
        : tareas.filter(tarea => tarea.estado === estado);
}


// BUSCAR TAREAS POR TITULO
export function BuscarPorNombre(tareas: Tarea[], nombre: string): Tarea[] {
    return tareas.filter(tarea =>
        tarea.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
}


// ACTUALIZAR UNA TAREA SIN MODIFICAR EL ARRAY ORIGINAL
export function ActualizarTarea(
    tareas: Tarea[],
    indice: number,
    cambios: Partial<Tarea>
): Tarea[] {

    return tareas.map((tarea, i) =>
        i === indice
            ? Object.freeze({ ...tarea, ...cambios })
            : tarea
    );
}


// ORDENAR TAREAS POR FECHA DE CREACION
export function OrdenarPorCreacion(tareas: Tarea[]): Tarea[] {
    return [...tareas].sort(
        (a, b) => a.creacion.getTime() - b.creacion.getTime()
    );
}


// =====================================================
// FUNCIONES IMPURAS: INTERACCION CON EL USUARIO
// =====================================================


// MOSTRAR DETALLES
export function MostrarDetalles(
    indice: number,
    tareas: Tarea[],
    rl: typeof import("readline-sync")
): Tarea[] {

    if (indice === 0) {
        return tareas;
    }

    const tarea = tareas[indice - 1];

    if (!tarea) {
        console.log("Valor invalido.");
        return tareas;
    }

    console.log("Nombre: ", tarea.nombre);

    console.log(
        "DESCRIPCION: ",
        tarea.descripcion === null || tarea.descripcion === ""
            ? "No hay descripcion"
            : tarea.descripcion
    );

    console.log("ESTADO: ", tarea.estado);
    console.log("DIFICULTAD: ", tarea.dificultad);
    console.log("CREACION: ", tarea.creacion);
    console.log("ULTIMA MODIFICACION: ", tarea.ultimaModificacion);

    console.log(
        "VENCIMIENTO: ",
        tarea.vencimiento === null || tarea.vencimiento === ""
            ? "No hay fecha de vencimiento"
            : tarea.vencimiento
    );

    console.log("Si desea editar la tarea presione E, sino 0 para volver");

    const opcion = rl.question("Ingrese una opcion: ");

    if (opcion === "E" || opcion === "e") {
        return EditarTarea(indice, tareas, rl);
    }

    return tareas;
}


// EDITAR TAREA
export function EditarTarea(
    indice: number,
    tareas: Tarea[],
    rl: typeof import("readline-sync")
): Tarea[] {

    const tarea = tareas[indice - 1];

    if (!tarea) {
        console.log("Valor invalido.");
        return tareas;
    }

    console.log("Si desea mantener los atributos, presione Enter.");

    // EDITAR NOMBRE
    const nuevoNombre = rl.question("Ingrese el nuevo nombre de la tarea: ");

    let nombre = tarea.nombre;

    if (nuevoNombre === "") {
        console.log("Se mantiene el nombre actual");
    } else if (nuevoNombre === " ") {
        console.log("El titulo no puede quedar vacio");
    } else if (nuevoNombre.length <= 100) {
        nombre = nuevoNombre;
        console.log("Nombre actualizado");
    } else {
        console.log("El titulo no puede superar los 100 caracteres");
    }


    // EDITAR DESCRIPCION
    const nuevaDescripcion = rl.question("Ingrese la nueva descripcion: ");

    let descripcion = tarea.descripcion;

    if (nuevaDescripcion === " ") {
        descripcion = null;
        console.log("Descripcion eliminada");
    } else if (nuevaDescripcion !== "") {
        if (nuevaDescripcion.length <= 500) {
            descripcion = nuevaDescripcion;
            console.log("Descripcion actualizada");
        } else {
            console.log("La descripcion no puede superar los 500 caracteres");
        }
    }


    // EDITAR ESTADO
    console.log("Ingrese el nuevo estado de la tarea:");

    const nuevoEstado = rl.question(
        "1=Pendiente, 2=En curso, 3=Terminada, 4=Cancelada: "
    );

    const estados: Record<string, string> = {
        "1": "Pendiente",
        "2": "En curso",
        "3": "Terminada",
        "4": "Cancelada"
    };

    const estado = nuevoEstado === ""
        ? tarea.estado
        : estados[nuevoEstado] || tarea.estado;

    if (nuevoEstado !== "" && !estados[nuevoEstado]) {
        console.log("Valor invalido. Se mantiene el estado actual");
    } else if (nuevoEstado !== "") {
        console.log("Estado actualizado");
    }


    // EDITAR DIFICULTAD
    console.log("Ingrese la nueva dificultad:");

    const nuevaDificultad = rl.question("1=Facil, 2=Medio, 3=Dificil: ");

    const dificultades: Record<string, string> = {
        "1": "Facil *",
        "2": "Medio **",
        "3": "Dificil ***"
    };

    const dificultad = nuevaDificultad === ""
        ? tarea.dificultad
        : dificultades[nuevaDificultad] || tarea.dificultad;

    if (nuevaDificultad !== "" && !dificultades[nuevaDificultad]) {
        console.log("Valor invalido. Se mantiene la dificultad actual");
    } else if (nuevaDificultad !== "") {
        console.log("Dificultad actualizada");
    }


    // EDITAR VENCIMIENTO
    const nuevoVencimiento = rl.question(
        "Ingrese la fecha de vencimiento (DD/MM/AAAA), Enter para mantener o espacio para borrar: "
    );

    let vencimiento = tarea.vencimiento;

    if (nuevoVencimiento === " ") {
        vencimiento = null;
        console.log("Fecha de vencimiento eliminada");
    } else if (nuevoVencimiento !== "") {
        if (
            nuevoVencimiento.length === 10 &&
            nuevoVencimiento[2] === "/" &&
            nuevoVencimiento[5] === "/"
        ) {
            vencimiento = nuevoVencimiento;
            console.log("Fecha de vencimiento actualizada");
        } else {
            console.log("Formato invalido. Se mantiene la fecha actual");
        }
    }


    // ACTUALIZAR TAREA
    const cambios: Partial<Tarea> = {
        nombre,
        descripcion,
        estado,
        dificultad,
        vencimiento,
        ultimaModificacion: new Date()
    };

    console.log("Tarea actualizada");

    return ActualizarTarea(tareas, indice - 1, cambios);
}


// MOSTRAR TAREAS
export function MostrarTareas(
    tareas: Tarea[],
    rl: typeof import("readline-sync"),
    estado: string
): Tarea[] {

    if (tareas.length === 0) {
        console.log("NO HAY TAREAS");
        return tareas;
    }

    const tareasFiltradas = FiltrarTareas(tareas, estado);

    if (tareasFiltradas.length === 0) {
        console.log("NO HAY TAREAS PARA ESTE ESTADO");
        return tareas;
    }

    console.log("Estas son las tareas:");

    tareasFiltradas
        .map((tarea, indice) => `TAREA [${indice + 1}] ${tarea.nombre}`)
        .forEach(nombre => console.log(nombre));

    console.log("Desea ver los detalles de alguna");

    const detalle = rl.questionInt(
        "Introduce el numero para verla o 0 para volver: "
    );

    if (detalle === 0) {
        return tareas;
    }

    if (detalle < 1 || detalle > tareasFiltradas.length) {
        console.log("Valor invalido.");
        return tareas;
    }

    // Buscar la tarea seleccionada en la lista original
    const tareaSeleccionada = tareasFiltradas[detalle - 1];

    const indiceOriginal = tareas.findIndex(
        tarea => tarea === tareaSeleccionada
    );

    return MostrarDetalles(indiceOriginal + 1, tareas, rl);
}


// BUSCAR TAREA
export function BuscarTarea(
    tareas: Tarea[],
    rl: typeof import("readline-sync")
): Tarea[] {

    if (tareas.length === 0) {
        console.log("NO HAY TAREAS");
        return tareas;
    }

    const busqueda = rl.question(
        "Introduce el titulo de una Tarea para buscarla: "
    );

    const encontradas = BuscarPorNombre(tareas, busqueda);

    console.log("RESULTADOS DE LA BUSQUEDA:");

    encontradas
        .map((tarea, indice) => `TAREA [${indice + 1}] ${tarea.nombre}`)
        .forEach(nombre => console.log(nombre));

    if (encontradas.length === 0) {
        console.log("No hay tareas relacionadas con la busqueda.");
        return tareas;
    }

    console.log("¿Deseas ver los detalles de alguna?");

    const detalle = rl.questionInt(
        "Introduce el numero para verla o 0 para volver: "
    );

    if (detalle === 0) {
        return tareas;
    }

    if (detalle < 1 || detalle > encontradas.length) {
        console.log("Valor invalido.");
        return tareas;
    }

    const tareaSeleccionada = encontradas[detalle - 1];

    const indiceOriginal = tareas.findIndex(
        tarea => tarea === tareaSeleccionada
    );

    return MostrarDetalles(indiceOriginal + 1, tareas, rl);
}
