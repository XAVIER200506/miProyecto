// Función para cargar el contenido de los ejercicios en la misma página
// Parámetro: exercise - Identificador del ejercicio a cargar (string)
// Esta función genera HTML dinámico basado en el ejercicio seleccionado e inserta en el DOM
function loadExercise(exercise) {
    let exerciseContent = "";

    switch (exercise) {
        case "ejercicio1":
            exerciseContent = `
                <h2>Ejercicio 1: Palíndromo</h2>
                <input type="text" id="palindromoInput" placeholder="Introduce una palabra o frase">
                <button onclick="esPalindromo(document.getElementById('palindromoInput').value)">Comprobar</button>
                <div id="palindromoResultado" class="result"></div>
                <button class="volver" onclick="goBack()">Regresar</button>
            `;
            break;
        case "ejercicio2":
            exerciseContent = `
                <h2>Ejercicio 2: Comparar dos números</h2>
                <input type="number" id="numero1" placeholder="Introduce el primer número">
                <input type="number" id="numero2" placeholder="Introduce el segundo número">
                <button onclick="compararNumeros()">Comparar</button>
                <div id="compararResultado" class="result"></div>
                <button class="volver" onclick="goBack()">Regresar</button>
            `;
            break;
        case "ejercicio3":
            exerciseContent = `
                <h2>Ejercicio 3: Vocales en una frase</h2>
                <input type="text" id="fraseVocales" placeholder="Introduce una frase">
                <button onclick="vocalesEnFrase(document.getElementById('fraseVocales').value)">Mostrar Vocales</button>
                <div id="vocalesResultado" class="result"></div>
                <button class="volver" onclick="goBack()">Regresar</button>
            `;
            break;
        case "ejercicio4":
            exerciseContent = `
                <h2>Ejercicio 4: Contar vocales</h2>
                <input type="text" id="fraseConteo" placeholder="Introduce una frase">
                <button onclick="contarVocales(document.getElementById('fraseConteo').value)">Contar Vocales</button>
                <div id="conteoResultado" class="result"></div>
                <button class="volver" onclick="goBack()">Regresar</button>
            `;
            break;
        case "ejercicioAJAX":
            exerciseContent = `
                <h2>Ejercicio AJAX</h2>
                <input type="text" id="urlInput" placeholder="Ingresa el link:">
                <button onclick="cargarContenido()">Mostrar Contenidos</button>
                <h3>Estado de la petición</h3>
                <div id="estadoPeticion" class="result"></div>
                <h3>Código de estado</h3>
                <div id="codigoEstado" class="result"></div>
                <h3>Cabeceras HTTP</h3>
                <div id="cabecerasHTTP" class="result"></div>
                <h3>Contenido</h3>
                <div id="contenidoRespuesta" class="result"></div>
                <button class="volver" onclick="goBack()">Regresar</button>
            `;
            break;
        default:
            exerciseContent = "<p>Selecciona un ejercicio del menú.</p>";
    }

    // Insertar el contenido generado en el contenedor correspondiente
    document.getElementById('exerciseContent').innerHTML = exerciseContent;
}

// Función para regresar al menú principal
// Limpia el contenedor de ejercicios para mostrar el menú inicial
function goBack() {
    document.getElementById('exerciseContent').innerHTML = "";
}

// Función para comprobar si un texto es palíndromo
// Parámetro: cadena - Texto a verificar (string)
// Limpia la cadena, la invierte y compara; muestra el resultado en el DOM
function esPalindromo(cadena) {
    var cadenaLimpia = cadena.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    var cadenaInvertida = cadenaLimpia.split('').reverse().join('');
    if (cadenaLimpia === cadenaInvertida) {
        document.getElementById("palindromoResultado").innerText = `"${cadena}" es un palíndromo.`;
    } else {
        document.getElementById("palindromoResultado").innerText = `"${cadena}" no es un palíndromo.`;
    }
}

// Función para comparar dos números
// Obtiene valores de inputs, valida y compara; muestra resultado en el DOM
function compararNumeros() {
    var num1 = parseFloat(document.getElementById("numero1").value);
    var num2 = parseFloat(document.getElementById("numero2").value);
    
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("compararResultado").innerText = "Por favor, ingresa dos números válidos.";
        return;
    }
    
    if (num1 > num2) {
        document.getElementById("compararResultado").innerText = `El primer número (${num1}) es mayor que el segundo (${num2}).`;
    } else if (num2 > num1) {
        document.getElementById("compararResultado").innerText = `El segundo número (${num2}) es mayor que el primero (${num1}).`;
    } else {
        document.getElementById("compararResultado").innerText = "Ambos números son iguales.";
    }
}

// Función para mostrar las vocales en una frase
// Parámetro: frase - Texto a analizar (string)
// Itera sobre la frase, recolecta vocales y muestra en el DOM
function vocalesEnFrase(frase) {
    const vocales = 'aeiouAEIOU';
    let vocalesEncontradas = [];
    for (let i = 0; i < frase.length; i++) {
        if (vocales.includes(frase[i])) {
            vocalesEncontradas.push(frase[i]);
        }
    }
    if (vocalesEncontradas.length > 0) {
        document.getElementById("vocalesResultado").innerText = `Las vocales encontradas en la frase son: ${vocalesEncontradas.join(", ")}.`;
    } else {
        document.getElementById("vocalesResultado").innerText = "No se encontraron vocales en la frase.";
    }
}

// Función para contar vocales
// Parámetro: frase - Texto a analizar (string)
// Cuenta ocurrencias de cada vocal (ignorando mayúsculas) y muestra formateado en el DOM
function contarVocales(frase) {
    const vocales = 'aeiouAEIOU';
    let conteo = {a: 0, e: 0, i: 0, o: 0, u: 0};
    for (let i = 0; i < frase.length; i++) {
        let letra = frase[i].toLowerCase();
        if (vocales.includes(letra)) {
            conteo[letra]++;
        }
    }
    document.getElementById("conteoResultado").innerText = `Conteo de vocales:\nA: ${conteo.a},\nE: ${conteo.e},\nI: ${conteo.i},\nO: ${conteo.o},\nU: ${conteo.u}.`;
}

// Función AJAX para cargar contenido desde una URL
// Obtiene URL del input, realiza petición con XMLHttpRequest y actualiza secciones del DOM con estados, cabeceras, contenido y código de estado
function cargarContenido() {
    const url = document.getElementById("urlInput").value;
    const xhr = new XMLHttpRequest();
    
    // Inicializar estados y limpiar contenedores de resultados
    document.getElementById("estadoPeticion").innerText = "No iniciada (readyState: 0)";
    document.getElementById("cabecerasHTTP").innerText = "";
    document.getElementById("contenidoRespuesta").innerText = "";
    document.getElementById("codigoEstado").innerText = "";

    xhr.onreadystatechange = function() {
        const estados = [
            "No iniciada (readyState: 0)",
            "Abierta (readyState: 1)",
            "Cabeceras recibidas (readyState: 2)",
            "Cargando (readyState: 3)",
            "Completada (readyState: 4)"
        ];
        document.getElementById("estadoPeticion").innerText = estados[xhr.readyState];

        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                document.getElementById("estadoPeticion").innerText = `Completado (${xhr.status})`;
                // Mostrar cabeceras recibidas
                document.getElementById("cabecerasHTTP").innerText = xhr.getAllResponseHeaders();
                
                // Mostrar contenido completo de la respuesta
                document.getElementById("contenidoRespuesta").innerText = xhr.responseText;
                
                // Mostrar código de estado HTTP
                document.getElementById("codigoEstado").innerText = `${xhr.status}`;
            } else {
                document.getElementById("estadoPeticion").innerText = `Error: ${xhr.status} ${xhr.statusText}`;
                document.getElementById("codigoEstado").innerText = `${xhr.status}`;
            }
        }
    };

    try {
        xhr.open("GET", url, true);
        xhr.send();
    } catch (error) {
        document.getElementById("estadoPeticion").innerText = "Error en la petición: " + error.message;
    }
}