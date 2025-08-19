// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function agregarAmigo() {
    // Capturar valor
    let capturarValor = document.getElementById("amigo");
    let nombre = capturarValor.value.trim();

    // Validar la entrada
    if (nombre === "") {
        alert("Por favor, inserte un nombre");
        return;
    }

    // Actualizar la lista de amigos
    amigos.push(nombre);

    // Limpiar el campo de entrada
    capturarValor.value = "";

    // Mostrar lista actualizada
    mostrarAmigos();
}

function mostrarAmigos() {
    // Obtener el elemento de la lista
    let lista = document.getElementById("listaAmigos");

    // Limpiar la lista existente
    lista.innerHTML = "";

    // Iterar sobre la lista
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }

    // Generar un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener el amigo sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en pantalla
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    let li = document.createElement("li");
    li.textContent = "Amigo sorteado: " + amigoSorteado;
    resultado.appendChild(li);
}
