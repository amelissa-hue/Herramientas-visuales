import { useState } from 'react';

export const TaskManager = () => {
    // Estado principal: lista de tareas (reemplaza el array names)
    const [tasks, setTasks] = useState<string[]>([
        "Aprender TypeScript",
        "Crear lista de tareas",
        "Implementar persistencia"
    ]);

    // Estado para nueva tarea
    const [newTask, setNewTask] = useState<string>("");

    // Booleano para controlar estado de carga (reemplaza isActive)
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Interfaz para tarea con más detalles (similar a Person)
    interface TaskDetail {
        id: number;
        title: string;
        completed: boolean;
        priority?: 'alta' | 'media' | 'baja'; // opcional como address
    }

    // Objeto de estadísticas (similar a user)
    let stats: TaskDetail = {
        id: 1,
        title: "Estadísticas de tareas",
        completed: false,
        priority: "alta"
    };

    // Función tradicional para mostrar estadísticas
    function showTaskStats() {
        console.log(
            `📊 Estadísticas:\n` +
            `Total tareas: ${tasks.length}\n` +
            `Primera tarea: ${tasks[0] || "Ninguna"}\n` +
            `Estado carga: ${isLoading ? "Cargando..." : "Listo"}`
        );
    }

    // Función asíncrona para cargar tareas desde API
    async function loadTasksFromAPI() {
        setIsLoading(true);
        try {
            // Simulando API (reemplaza la URL original)
            const respuesta = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=3"
            );
            const data = await respuesta.json();
            
            // Transformar datos de API al formato que necesitamos
            const apiTasks = data.map((item: any) => item.title);
            setTasks(apiTasks);
            
            console.log("✅ Tareas cargadas desde API:", apiTasks);
        } catch (error) {
            console.error("❌ Error al cargar tareas:", error);
        } finally {
            setIsLoading(false);
        }
    }

    // Función para agregar tarea (nueva lógica)
    const addTask = () => {
        if (newTask.trim()) {
            setTasks([...tasks, newTask.trim()]);
            setNewTask("");
            console.log(`✅ Tarea agregada: "${newTask}"`);
        }
    };

    // Función para eliminar tarea
    const deleteTask = (index: number) => {
        const removedTask = tasks[index];
        setTasks(tasks.filter((_, i) => i !== index));
        console.log(`🗑️ Tarea eliminada: "${removedTask}"`);
    };

    return (
        <>
            <h1>📋 Task Manager</h1>

            {/* Operador ternario - Estado de carga */}
            <h4>Estado del sistema:</h4>
            <p>{isLoading ? "⏳ Cargando tareas..." : "✅ Sistema listo"}</p>

            {/* Acceso por posición - Primera tarea */}
            <h4>Primera tarea de la lista:</h4>
            <p>📌 {tasks[0] || "No hay tareas aún"}</p>

            {/* Mapping - Lista completa de tareas */}
            <h4>📝 Lista de tareas:</h4>
            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}
                        <button 
                            onClick={() => deleteTask(index)}
                            style={{ marginLeft: '10px', padding: '2px 8px' }}
                        >
                            ❌
                        </button>
                    </li>
                ))}
            </ul>

            {/* Join - Mostrar tareas separadas */}
            <h4>📋 Tareas separadas por comas:</h4>
            <p>{tasks.join(" → ")}</p>

            {/* Objeto literals - Estadísticas */}
            <h4>📊 Estadísticas de tareas:</h4>
            <ul>
                <li>📌 ID Estadística: {stats.id}</li>
                <li>📌 Título: {stats.title}</li>
                <li>📌 Completada: {stats.completed ? "✅ Sí" : "❌ No"}</li>
                <li>📌 Prioridad: {stats.priority || "No definida"}</li>
                <li>📊 Total tareas actuales: {tasks.length}</li>
            </ul>

            {/* Input para nueva tarea (nuevo elemento) */}
            <h4>➕ Agregar nueva tarea:</h4>
            <div>
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Escribe una tarea..."
                    style={{ padding: '8px', marginRight: '10px' }}
                />
                <button onClick={addTask}>
                    Agregar Tarea
                </button>
            </div>

            {/* Botón función normal */}
            <h4>🖨️ Imprimir estadísticas en consola:</h4>
            <button onClick={showTaskStats}>
                Mostrar estadísticas en consola
            </button>

            {/* Función flecha - Mostrar tareas */}
            <h4>⚡ Función flecha:</h4>
            <button
                onClick={() =>
                    console.log(
                        `📋 Tareas actuales:\n` +
                        `Total: ${tasks.length}\n` +
                        `Lista: ${tasks.join(", ")}`
                    )
                }
            >
                Mostrar tareas con función flecha
            </button>

            {/* Función async - Cargar desde API */}
            <h4>🌐 Función asíncrona:</h4>
            <button 
                onClick={() => loadTasksFromAPI()}
                disabled={isLoading}
            >
                {isLoading ? "Cargando..." : "Obtener tareas desde API"}
            </button>
        </>
    );
};