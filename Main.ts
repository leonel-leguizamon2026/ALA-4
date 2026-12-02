
import rl from "readline-sync";
import { BuscarTarea, MostrarTareas } from "./FuncionesTareas";
import { CrearTarea } from "./CrearTarea.js";
import { Tarea } from "./Tarea";


// MENU PARA VER TAREAS
function MenuVerTareas(tareas: Tarea[]): Tarea[] {

    console.log("              ");
    console.log("¿Que tareas desea ver?");
    console.log("[1] Ver TODAS las tareas");
    console.log("[2] Ver las tareas PENDIENTES");
    console.log("[3] Ver tareas EN CURSO");
    console.log("[4] Ver tareas TERMINADAS");
    console.log("[5] Ver tareas CANCELADAS");
    console.log("[0] Volver");

    const opcion = rl.questionInt("Ingrese una opcion: ");

    const estados: Record<number, string> = {
        1: "Todas",
        2: "Pendiente",
        3: "En curso",
        4: "Terminada",
        5: "Cancelada"
    };

    if (opcion === 0) {
        return tareas;
    }

    if (estados[opcion]) {
        const tareasActualizadas = MostrarTareas(
            tareas,
            rl,
            estados[opcion]
        );

        return MenuVerTareas(tareasActualizadas);
    }

    console.log("Valor invalido");

    return MenuVerTareas(tareas);
}


// MENU PRINCIPAL
function MenuPrincipal(tareas: Tarea[]): void {

    console.log("              ");
    console.log("Hola Leo");
    console.log("¿Que desea hacer?");
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[0] Salir");

    const opcion = rl.questionInt("Ingrese una opcion: ");

    switch (opcion) {

        case 1: {
            const tareasActualizadas = MenuVerTareas(tareas);
            MenuPrincipal(tareasActualizadas);
            return;
        }

        case 2: {
            const tareasActualizadas = BuscarTarea(tareas, rl);
            MenuPrincipal(tareasActualizadas);
            return;
        }

        case 3: {
            const tareasActualizadas = CrearTarea(tareas, rl);
            MenuPrincipal(tareasActualizadas);
            return;
        }

        case 0: {
            console.log("Selecciono Salir");
            console.log("Saliendo");
            return;
        }

        default: {
            console.log("Valor invalido");
            console.log("Ingrese una de las opciones en pantalla");
            MenuPrincipal(tareas);
            return;
        }
    }
}


// INICIO DEL PROGRAMA
console.log("Por defecto el orden en el que se muestran");
console.log("las tareas es por fecha de creacion");

MenuPrincipal([]);

