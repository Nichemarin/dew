// Nombre del alumno: Luis Gabriel Taba Rojas

class Gasto {

    constructor(concepto, importe, categoria) {
        this.concepto = concepto;
        this.importe = importe;
        this.categoria = categoria;

        if (this.importe >= 50) {
            this.esAlto = true;
        } else {
            this.esAlto = false;
        }
    }


    formatear() {
        return `[${this.categoria}]${this.concepto} - ${this.importe}`
    }

}

const gastos = []

const form = document.getElementById("gastoForm");

try{
    localStorage.setItem("mis_gastos", JSON.stringify(gastos));
}catch (error){
    if(error.name === "QuotaExceededError"){
        console.error("Error: Almacenamiento lleno");
    }else{
        console.error(error);
    }
}

data = localStorage.getItem("mis_gastos");
loadData =JSON.parse(data);


form.addEventListener("submit", (e) => {

    e.preventDefault();

    const concepto = document.getElementById("concepto");
    const importe = document.getElementById("importe");
    const categoria = document.getElementById("categoria");

    const gasto = new Gasto(concepto.value, importe.value, categoria.value);

    gastos.push(gasto);
    loadData.push(gasto);
    localStorage.setItem('mis_gastos', JSON.stringify(loadData));


    concepto.value = "";
    importe.value = "";

    function renderizarGastos() {
        const ul = document.getElementById("listaGastos");

        const newLi = document.createElement("LI");
        newLi.textContent = gasto.formatear();

        if (gasto.esAlto) {
            newLi.classList.add("gasto-alto")
        }

        const spanTotal = document.getElementById("totalGastos"); 

        const total = parseFloat(spanTotal.textContent);
        const valor = parseFloat(gasto.importe);

        const suma = total + valor;

        spanTotal.textContent = suma;

        ul.appendChild(newLi);

    }

    renderizarGastos();


    function borrarTodo() {
        const btnBorrar = document.getElementById("btnVaciar");
        btnBorrar.addEventListener("click", () => {
            gastos = [];
            localStorage.clear()
            renderizarGastos();
        })
    }
})

