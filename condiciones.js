//datos de la condicion

const cupoCata = 8;
const inscritos = 5;

if (cupoCata > inscritos) {
    console.log("hay cupos, abrir reserva");
} else {
    console.log ("Cata llena, lista de espera ")
}


// un pedazo de codigo corre, pero esta mal

const cantidadTazas = 0;

if (cantidadTazas > 2) {
    console.log ("solo puedes reservar maximo 2 tazas");
} else { 
    console.log ("Reserva confirmada");
}


const cantidadTazas = 0;

if (cantidadTazas === 1 || cantidadTazas === 2) {
    console.log("reserva Confirmada")
} else { 
    console.log ("Debes seleccionar Minimo 1 y maximo 2")
}

// lista de metodos, se llama array 
const metodos = ["v60", "Kyoto drip", "siphon" , "prensa Francesa" ];


 // Instruccion que corre la lista y hace algo con cada elemento

for (const metodo of metodos) {
    console.log(metodo);
}

console.log("fin del programa")
