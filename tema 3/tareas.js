const API_URL = "http://localhost:8000/";

async function getTasks() {
    const url = API_URL + "tasks";
    try {
        const res = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`404: No se encuentra el recurso tasks`);
            }
            if (res.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${res.status}`);
        }
        return await res.json()
    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el tarea:", error.message);
    }
}

async function createTasks(task) {

    const url = API_URL + "tasks";
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(task),
    }

    try {
        const res = await fetch(url, options)
        if (!res.ok) {
            throw new Error(`Error HTTP inesperado: ${res.status}`);
        }

        const newTask = await res.json();
        return newTask;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al crear Tarea:", error.message);
        return {
            name: "Error al crear la tarea: " + error.message
        }
    }
}

async function createExampleTask() {
    const exampleTask = {
        "title": "Example",
        "description": "This is an example task",
        "priority": "low",
        "estimated_hours": 8,
        "project_id": 3,
        "is_start_node": true,
        "is_end_node": false,
        "depends_on": [
        ],
        "assignees": [
            "Niche"
        ]
    }

    const serverTask = await createTasks(exampleTask);
}