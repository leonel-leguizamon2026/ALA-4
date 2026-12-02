
import { Tarea } from "./Tarea";

// FUNCION PURA: agrega una tarea sin modificar el array original
export function AgregarTarea(tareas: Tarea[], nuevaTarea: Tarea): Tarea[] {
    return [...tareas, nuevaTarea];
}


// FUNCION IMPURA: solicita el nombre
function IngresarNombre(rl: typeof import("readline-sync")): string {
    const nombre = rl.question("Ingrese el nombre de la tarea: ");

    if (nombre === "") {
        console.log("El titulo es obligatorio");
        return IngresarNombre(rl);
    }

    if (nombre.length > 100) {
        console.log("El titulo no puede superar los 100 caracteres");
        return IngresarNombre(rl);
    }

    return nombre;
}


// FUNCION IMPURA: solicita la descripcion
function IngresarDescripcion(rl: typeof import("readline-sync")): string {
    const descripcion = rl.question("Ingrese la descripcion de la tarea: ");

    if (descripcion.length > 500) {
        console.log("La descripcion no puede superar los 500 caracteres");
        return IngresarDescripcion(rl);
    }

    return descripcion;
}


// FUNCION IMPURA: solicita el estado
function IngresarEstado(rl: typeof import("readline-sync")): string {
    const estados: Record<string, string> = {
        "1": "Pendiente",
        "2": "En curso",
        "3": "Terminada",
        "4": "Cancelada"
    };

    console.log("Estado de la tarea");
    const opcion = rl.question("1=Pendiente, 2=En curso, 3=Terminada, 4=Cancelada: ");

    if (!estados[opcion]) {
        console.log("Valor invalido, ingrese de nuevo");
        return IngresarEstado(rl);
    }

    return estados[opcion];
}


// FUNCION IMPURA: solicita la dificultad
function IngresarDificultad(rl: typeof import("readline-sync")): string {
    const dificultades: Record<string, string> = {
        "1": "Facil *",
        "2": "Medio **",
        "3": "Dificil ***"
    };

    console.log("Dificultad");
    const opcion = rl.question("1=Facil, 2=Medio, 3=Dificil: ");

    if (!dificultades[opcion]) {
        console.log("Valor invalido, ingrese de nuevo");
        return IngresarDificultad(rl);
    }

    return dificultades[opcion];
}


// FUNCION IMPURA: solicita el vencimiento
function IngresarVencimiento(rl: typeof import("readline-sync")): string | null {
    const vencimiento = rl.question(
        "Ingrese la fecha de vencimiento (DD/MM/AAAA) o presione Enter para dejarla vacia: "
    );

    if (vencimiento === "") {
        return null;
    }

    if (
        vencimiento.length !== 10 ||
        vencimiento[2] !== "/" ||
        vencimiento[5] !== "/"
    ) {
        console.log("Formato invalido. Use DD/MM/AAAA");
        return IngresarVencimiento(rl);
    }

    return vencimiento;
}


// FUNCION IMPURA: solicita los datos y crea la tarea
export function CrearTarea(
    tareas: Tarea[],
    rl: typeof import("readline-sync")
): Tarea[] {

    const nombre = IngresarNombre(rl);
    const descripcion = IngresarDescripcion(rl);
    const estado = IngresarEstado(rl);
    const dificultad = IngresarDificultad(rl);

    const fecha = new Date();

    const nuevaTarea: Tarea = Object.freeze({
        nombre: nombre,
        descripcion: descripcion === "" ? null : descripcion,
        estado: estado,
        dificultad: dificultad,
        creacion: fecha,
        ultimaModificacion: fecha,
        vencimiento: IngresarVencimiento(rl)
    });

    console.log("TAREA CREADA");

    return AgregarTarea(tareas, nuevaTarea);
}
