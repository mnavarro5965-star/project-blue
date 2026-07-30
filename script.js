/* =====================================================
   PROJECT BLUE
   Made by Marta 💙
===================================================== */

const output = document.getElementById("output");
const terminalScreen = document.getElementById("terminalScreen");
const website = document.getElementById("website");
const restart = document.getElementById("restart");

/* ===============================
   MENSAJES TERMINAL
================================ */

const mensajes = [

"══════════════════════════════════════════════════",
"PROJECT BLUE",
"Build 2.0",
"Made by Marta 💙",
"══════════════════════════════════════════════════",
"",
"Initialising...",
"",
"Loading memory.dll..................... OK",
"Loading feelings.dll................... OK",
"Loading blueHeart.dll.................. OK",
"Loading sharedMoments.dll.............. OK",
"",
"Connecting database...",
"",
"Database connected.",
"",
"Searching favourite person...",
"",
"✔ Gordito 💙",
"",
"Searching favourite nickname...",
"",
"✔ Enana",
"",
"Searching favourite colour...",
"",
"✔ Blue Heart 💙",
"",
"Searching favourite game...",
"",
"✔ FIFA",
"",
"Searching favourite food...",
"",
"✔ Hamburguesas",
"✔ Cochipapas",
"",
"Searching favourite song...",
"",
"✔ Reina - Mora",
"",
"Relationship found.",
"",
"Start date:",
"24 / 08 / 2024",
"",
"Calculating...",
"",
"Result:",
"1 año y 11 meses 💙",
"",
"Scanning relationship...",
"",
"Some difficult moments detected...",
"",
"Searching solution...",
"",
"No automatic fix found.",
"",
"Manual solution required.",
"",
"Recommended action:",
"",
"Keep choosing each other.",
"",
"Saving memories...",
"OK",
"",
"Saving future...",
"",
"Permission denied.",
"",
"Reason:",
"",
"The future cannot be predicted.",
"",
"But...",
"",
"It can be built.",
"",
"Opening hidden file...",
"",
"love_letter.project",
"",
"Access granted...",
"",
"Loading..."
];

/* ===============================
   EFECTO ESCRITURA
================================ */

let linea = 0;

function escribirLinea(){

    if(linea >= mensajes.length){

        setTimeout(cambiarPantalla,2000);

        return;

    }

    const div = document.createElement("div");

    div.classList.add("line");

    output.appendChild(div);

    let letra = 0;

    function escribir(){

        if(letra < mensajes[linea].length){

            div.textContent += mensajes[linea][letra];

            letra++;

            output.scrollTop = output.scrollHeight;

            setTimeout(escribir,20);

        }else{

            linea++;

            setTimeout(escribirLinea,220);

        }

    }

    escribir();

}

escribirLinea();

/* ===============================
   CAMBIO A WEB
================================ */

function cambiarPantalla(){

    terminalScreen.style.opacity="0";

    setTimeout(()=>{

        terminalScreen.style.display="none";

        website.classList.remove("hidden");

        window.scrollTo(0,0);

    },1200);

}

/* ===============================
   BOTÓN FINAL
================================ */

restart.addEventListener("click",()=>{

    location.reload();

});

/* ===============================
   MENSAJES OCULTOS
================================ */

console.clear();

console.log("%cPROJECT BLUE","color:#60a5fa;font-size:30px;font-weight:bold;");

console.log("%cHola, gordito 💙","color:#93c5fd;font-size:20px;");

console.log("");

console.log("Sabía que ibas a abrir la consola 😜");

console.log("");

console.log("Gracias por enseñarme un poquito de este mundo.");

console.log("Puede que todavía no sepa mucho...");

console.log("Pero esta página existe gracias a ti.");

console.log("");

console.log("Te quiero muchísimo.");

console.log("Te amo más todavía.");

console.log("");

console.log("- Marta 💙");