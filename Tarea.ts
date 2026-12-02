export type Tarea = Readonly<{
    nombre: string;
    descripcion: string | null;
    estado: string;
    dificultad: string;
    creacion: Date;
    ultimaModificacion: Date;
    vencimiento: string | null;
}>;
