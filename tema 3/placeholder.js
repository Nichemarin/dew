const API_URL = "https://jsonplaceholder.typicode.com/";
const inputUserid = document.getElementById("user-id");
const btnBuscarUser = document.getElementById("buscar-user");
const spanUserName = document.getElementById("user-name");

const inputPostId = document.getElementById("post-id");
const btnBuscarPost = document.getElementById("buscar-post");
const h3Titulo = document.getElementById("titulo");
const pBody = document.getElementById("body");

const olUser = document.getElementById("user-list");

async function obtenerUsuario(id) {
    try {
        const url = API_URL + "users/" + id;
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El usuario con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        const usuario = await respuesta.json();
        return usuario;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el usuario:", error.message);
    }
}

btnBuscarUser.addEventListener("click", async () =>{
    const idUser = inputUserid.value;
    const user = await obtenerUsuario(idUser);
    spanUserName.textContent = user.name;
})

async function obtenerPost(id) {
    try {
        const url = API_URL + "posts/" + id;
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El post con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        const post = await respuesta.json();
        return post;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el post:", error.message);
    }
}

btnBuscarPost.addEventListener("click", async () =>{
    const idPost = inputPostId.value;
    const post = await obtenerPost(idPost);
    h3Titulo.textContent = post.title;
    pBody.textContent = post.body;
})

async function get_users() {
    try {
        const url = API_URL + "users/";
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El post con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        
        const users = await respuesta.json();
        users.forEach((user) => {
            const newLi = document.createElement("LI");
            newLi.textContent = `Nombre: ${user.name}`
            newLi.dataset.id = user.id;
            olUser.appendChild(newLi);
        })

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el post:", error.message);
    }
}

get_users();

olUser.addEventListener("click", async (e) =>{
    if (e.target.)
})