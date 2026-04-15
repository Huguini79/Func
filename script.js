let operador = '';
let m = 0;
let m_lista = [];
let resultado = 0;

// let div_resultado = document.getElementById('resultado');

// Saber qué operador se va a utilizar en la función
function detectarOperador(f_x_definido) {
    for (let i = 0; i <= f_x_definido.length; ++i) {
        if (f_x_definido[i] === '-') {
            console.log("Operador: resta");
            operador = "resta";
            break;

        } else {
            console.log("Operador: suma");
            operador = "suma";
            break;

        }
    }
}

// y = mx
function detectarNumero(f_x_definido) {
    let offset = -1;
    for (let i = 0; i <= f_x_definido.length; ++i) {
        offset++;
        if (Number.isInteger(parseInt(f_x_definido[i]))) {
            m_lista[offset] = parseInt(f_x_definido[i]);
        }
    }

    if (operador === 'resta') {
        // Número negativo
        m = -Math.abs(Number(m_lista.join(''))); // Se supone que en la primera posición del <input>, está el número, NO ME JUEGUES UNA MALA PASADA USUARIO
    
    } else {
        // Número positivo
        m = Number(m_lista.join('')); // Se supone que en la primera posición del <input>, está el número, NO ME JUEGUES UNA MALA PASADA USUARIO
    }

    console.log("m = "+ m);

}

// f(x)
function f(x) {
    console.log("x: "+ x);

    resultado = m * x;

    console.log("Resultado: "+ resultado);

    MostrarResultado();

}

function MostrarResultado() {
    alert(`Resultado: ${resultado}`);
}

function Enviar() {
    // Obtener valores
    let f_x_definido = document.getElementById('f_x_definido').value;
    let x = parseInt(document.getElementById('valor_x').value);

    // Escanear si m es negativo o positivo, para saber qué operador vamos a utilizar para la fórmula de la función (+, -, *, /)
    detectarOperador(f_x_definido);

    // Escanear la cadena de texto para saber qué número tenemos para hacer la operación sobre el operador que hemos recibido
    // y = mx
    detectarNumero(f_x_definido);

    // Finalmente, calcular el resultado usando la función f(x)
    f(x);
}