const API_URL = "http://localhost:8000/";

const ulTaskList = document.getElementById("tasks-lists");
const formCreateTasks = document.getElementById("form-create-tasks");
const inputTitle = document.getElementById("title");
const inputPriority = document.getElementById("priority");
const checkStartNode = document.getElementById("start-node");
const checkEndNode = document.getElementById("end-node");
const inputProject = document.getElementById("projects");
let projects;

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

async function getProjects() {
    const url = API_URL + "projects";
    try {
        const res = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`404: No se encuentra el recurso projects`);
            }
            if (res.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${res.status}`);
        }
        return await res.json()
    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener los projectos:", error.message);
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
    console.log(serverTask)
    showAllTasks()
}

function showTask(tasks) {
    tasks.forEach(t => {
        const li = document.createElement("LI");
        li.textContent = t.title;
        li.classList = t.priority
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent ="Eliminar"
        deleteBtn.classList.add("btnDelete");
        li.append(deleteBtn);
        li.dataset.id = t.id;
        ulTaskList.append(li);
    });
}

async function showAllTasks() {
    ulTaskList.textContent = "Cargando..."
    const tasks = await getTasks();
    ulTaskList.textContent = ""
    showTask(tasks);
}
formCreateTasks.addEventListener("submit", async (e) => {
    e.preventDefault();
    const newTask = {
        "title": inputTitle.value,
        "description": "This is an example task",
        "priority": inputPriority.value,
        "estimated_hours": 8,
        "project_id": inputProject.value,
        "is_start_node": checkStartNode.checked,
        "is_end_node": checkEndNode.checked,
        "depends_on": [],
        "assignees": [

        ]
    }
    const serverTask = await createTasks(newTask);
    console.log(newTask)
    showAllTasks()
})

async function getAllProjects() {
    projects = await getProjects();
    projects.forEach(p => {
        const options = document.createElement("option");
        options.textContent = p.code; + ": " + p.name;
        options.value = p.id;
        inputProject.append(options);
    })
}

async function deleteTask(id) {
    const url = API_URL + "tasks/" + id;
    const options = {
        method: "DELETE",
    }

    try {
        const res = await fetch(url, options)
        if (!res.ok) {
            throw new Error(`Error HTTP inesperado: ${res.status}`);
        }

        return true;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al borrar Tarea:", error.message);
        return {
            name: "Error al borrar la tarea: " + error.message
        }
    }
}
ulTaskList.addEventListener("click", async (e) =>{
    const element = e.target;
    if (element.classList.contains("btnDelete")){
        const id = element.parentElement.dataset.id;
        deleteTask(id);
        showAllTasks();
    }
})

getAllProjects();

showAllTasks();