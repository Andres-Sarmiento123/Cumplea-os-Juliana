// ====================================
// REGALO PARA amor ❤️
// Script - Parte 1
// ====================================

let nivel = 1;

const mapas = [

[
"###############",
"#S        #   #",
"# ######  # # #",
"#      #    # #",
"###### ###### #",
"#            ##",
"# ####### #####",
"#       #     #",
"##### # ##### #",
"#   # #     # #",
"# # ##### # # #",
"# #       #   #",
"# ####### ### #",
"#          G  #",
"###############"
],

[
"###############",
"#S#         # #",
"# # ####### # #",
"# #       # # #",
"# ##### # # # #",
"#     # # #   #",
"##### # # #####",
"#   # # #     #",
"# # # # ##### #",
"# #   #     # #",
"# ######### # #",
"#         # # #",
"######### # # #",
"#        G#   #",
"###############"
]

];

let mapaActual = [];
let jugadorX = 0;
let jugadorY = 0;
function iniciarJuego(){
let musica = document.getElementById("musicaFondo");

musica.volume = 0.35;

musica.play().catch(function(error){
    console.log("No se pudo iniciar la música:", error);
});
    document.getElementById("inicio").style.display="none";
    document.getElementById("juego").style.display="block";

    nuevoLaberinto();

}

function nuevoLaberinto(){

    let numero=Math.floor(Math.random()*mapas.length);

    mapaActual=mapas[numero];

    for(let y=0;y<mapaActual.length;y++){

        for(let x=0;x<mapaActual[y].length;x++){

            if(mapaActual[y][x]=="S"){

                jugadorX=x;
                jugadorY=y;

            }

        }

    }

    dibujarLaberinto();

}

function dibujarLaberinto(){

    let html="<div id='laberinto'>";

    for(let y=0;y<mapaActual.length;y++){

        for(let x=0;x<mapaActual[y].length;x++){

            if(jugadorX==x && jugadorY==y){

                html+="<div class='casilla jugador'>❤️</div>";

            }else{

                let c=mapaActual[y][x];

                if(c=="#"){

                    html+="<div class='casilla pared'></div>";

                }else if(c=="G"){

                    html+="<div class='casilla meta'>🌹</div>";

                }else{

                    html+="<div class='casilla camino'></div>";

                }

            }

        }

    }

    html+="</div>";

    html+=`
    <div id="controles">

        <button onclick="mover(0,-1)">⬆️</button><br>

        <button onclick="mover(-1,0)">⬅️</button>

        <button onclick="mover(0,1)">⬇️</button>

        <button onclick="mover(1,0)">➡️</button>

    </div>
    `;

    document.getElementById("tituloNivel").innerHTML="🟢 Nivel 1 - Laberinto";

    document.getElementById("contenido").innerHTML=html;

}
function mover(dx,dy){

    let nuevoX = jugadorX + dx;
    let nuevoY = jugadorY + dy;

    // Evitar salir del mapa
    if(nuevoY < 0 || nuevoY >= mapaActual.length) return;
    if(nuevoX < 0 || nuevoX >= mapaActual[0].length) return;

    let casilla = mapaActual[nuevoY][nuevoX];

    // Si toca una pared
    if(casilla=="#"){

        alert("💥 ¡Tocaste una pared!\nEl laberinto cambió.");

        nuevoLaberinto();

        return;

    }

    jugadorX = nuevoX;
    jugadorY = nuevoY;

    // Llegó a la meta
    if(casilla=="G"){

        mostrarFoto1();

        return;

    }

    dibujarLaberinto();

}

function mostrarFoto1(){

    document.getElementById("tituloNivel").innerHTML="❤️ Nivel 1 Completado";

    document.getElementById("contenido").innerHTML=`

        <img src="foto1.jpg"
        style="width:90%;max-width:320px;border-radius:20px;">

        <h2>¡Lo lograste!</h2>

        <p>
        Mi amor, encontraste la salida del laberinto.
        Ahora viene el siguiente reto. ❤️
        </p>

        <button onclick="nivel2()">
            Continuar al Nivel 2 🧩
        </button>

    `;

}
function nivel2(){

    document.getElementById("tituloNivel").innerHTML="🧩 Nivel 2 - Rompecabezas";

    piezas=[0,1,2,3,4,5,6,7,8];

    for(let i=piezas.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [piezas[i],piezas[j]]=[piezas[j],piezas[i]];

    }

    dibujarPuzzle();

} // ← ESTA LLAVE FALTABA

function seleccionarPieza(indice){

    if(seleccionada==-1){

        seleccionada=indice;

        document.getElementsByClassName("pieza")[indice].style.border="4px solid yellow";

        return;

    }

    let temp=piezas[seleccionada];
    piezas[seleccionada]=piezas[indice];
    piezas[indice]=temp;

    seleccionada=-1;

    dibujarPuzzle();

    comprobarPuzzle();

}
function comprobarPuzzle(){

    for(let i=0;i<9;i++){

        if(piezas[i]!=i){
            return;
        }

    }

    // Mostrar la foto completa unos segundos
    document.getElementById("contenido").innerHTML=`

        <img src="rompecabezas.jpg"
        style="
        width:90%;
        max-width:320px;
        border-radius:20px;
        box-shadow:0 0 20px white;
        ">

        <h2 style="margin-top:20px;">
        ❤️ ¡Lo lograste! ❤️
        </h2>

        <p>
        Qué hermosa te ves mi amor. ❤️
        </p>

    `;

    // Esperar 4 segundos y pasar al siguiente nivel
    setTimeout(function(){

        nivel3();

    },4000);

}


let piezas = [];
let seleccionada = -1;
function dibujarPuzzle(){

    let html = "<h3>🧩 Ordena la imagen</h3>";
    html += "<div id='puzzle'>";

    for(let i=0;i<9;i++){

        let pieza = piezas[i];

        let x = (pieza % 3) * 100;
        let y = Math.floor(pieza / 3) * 100;

        html += `
        <div class="pieza"
             onclick="seleccionarPieza(${i})"
             style="
                background-image:url('rompecabezas.jpg');
                background-position:-${x}px -${y}px;
             ">
        </div>`;
    }

    html += "</div>";

    document.getElementById("contenido").innerHTML = html;
}
let velasApagadas = 0;
const totalVelas = 26;
function nivel3(){

    velasApagadas = 0;

    document.getElementById("tituloNivel").innerHTML =
    "🎂 Nivel 3 - Apaga las 26 velas";

    let html = `
    <h3 id="contadorVelas">
        Velas apagadas: 0 / 26
    </h3>

    <div id="pastel">
    `;

    for(let i=0;i<26;i++){

        html += `
        <div class="vela"
             onclick="apagarVela(this)">
             🕯️
        </div>
        `;

    }

    html += `
    </div>
    `;

    document.getElementById("contenido").innerHTML = html;

}

function apagarVela(vela){

    if(vela.innerHTML=="💨"){
        return;
    }

    vela.innerHTML="💨";

    velasApagadas++;

    document.getElementById("contadorVelas").innerHTML =
    "Velas apagadas: " +
    velasApagadas +
    " / " +
    totalVelas;

    if(velasApagadas==26){

        setTimeout(function(){
        let musica = document.getElementById("musicaFondo");

musica.pause();

musica.currentTime = 0;
mostrarFinal();

        },500);

    }

}
const carta = `
Mi hermosa Juliana ❤️

Antes de todo, quiero que veas este video que hice para ti en el año 2020. Quise incluirlo en esta sorpresa porque representa un recuerdo muy especial y me hace recordar lo mucho que te amo desde entonces.

Hoy celebramos tus 26 años.

Quiero darte las gracias por cada sonrisa, cada abrazo y cada momento que hemos compartido.

Eres la mujer que amo con todo mi corazón.

Deseo pasar muchos años a tu lado y que, en cada cumpleaños, pueda seguir sorprendiéndote con detalles hechos con todo mi amor.

Espero que hayas disfrutado este pequeño juego. Cada nivel fue creado con mucho cariño, pensando en ti y en la sonrisa que esperaba ver en tu rostro al jugarlo.

Gracias por existir, por acompañarme y por hacer mi vida mucho más feliz.

❤️ ¡FELIZ CUMPLEAÑOS, MI AMOR! ❤️

Espero que este nuevo año de tu vida esté lleno de momentos inolvidables, sonrisas, sueños cumplidos y de muchas razones para ser feliz. Y deseo seguir acompañándote para crear juntos recuerdos tan especiales como este

Te amo hoy, mañana y siempre.

Con todo mi amor,

Andrés ❤️
`;

function mostrarFinal(){

    document.getElementById("tituloNivel").innerHTML =
    "🎉 ¡Feliz Cumpleaños! 🎉";

    document.getElementById("contenido").innerHTML = `

        <h2>❤️ Feliz Cumpleaños amor ❤️</h2>

        <video id="videoFinal"
        controls
        autoplay
        style="width:90%;max-width:400px;border-radius:20px;">

            <source src="video.mp4" type="video/mp4">

        </video>

        <div id="carta"
        style="
        margin-top:25px;
        text-align:left;
        white-space:pre-line;
        font-size:18px;">
        </div>

    `;

    let video = document.getElementById("videoFinal");

    video.onended = function(){

        escribirCarta();

    };

}
function escribirCarta(){

    let i = 0;

    let destino = document.getElementById("carta");

    destino.innerHTML = "";

    let intervalo = setInterval(function(){

        destino.innerHTML += carta.charAt(i);

        i++;

        if(i >= carta.length){

            clearInterval(intervalo);

        }

    },40);

}

function verificarClave(){

    const clave =
    document.getElementById("clave").value;

    if(clave==="amor26"){

        document.getElementById("bloqueo").style.display="none";

        document.getElementById("inicio").style.display="block";

    }else{

        alert("❌ Contraseña incorrecta");

    }

}

