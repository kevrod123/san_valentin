const carta = document.getElementById("carta");
const valentin = document.getElementById("valentin");
const openBtn = document.getElementById("openBtn");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const mensaje = document.getElementById("mensaje");
const foto = document.getElementById("foto");
const music = document.getElementById("music");

let scaleYes = 1;
let scaleNo = 1;

// Abrir carta
openBtn.onclick = () => {
    carta.style.display = "none";
    valentin.style.display = "block";
};

// NO → se hace pequeño / SÍ → grande
function growYesShrinkNo() {
    scaleNo -= 0.12;
    scaleYes += 0.15;

    if (scaleNo < 0.35) scaleNo = 0.35;
    if (scaleYes > 2.3) scaleYes = 2.3;

    noBtn.style.transform = `scale(${scaleNo})`;
    yesBtn.style.transform = `scale(${scaleYes})`;
}

noBtn.addEventListener("touchstart", growYesShrinkNo);
noBtn.addEventListener("mouseenter", growYesShrinkNo);

// SÍ
yesBtn.onclick = () => {
    mensaje.innerHTML = "💖 ¡Sabía que dirías que sí!💖Quiero decirte que me siento afortunado de tenerte a mi lado gracias por ser parte de mi vida y hacer mis dias mas bonitos mi corazon😘 por ser tan linda conmigo me encanta los detalles que me das mi amor😍me encanta pasar tiempo contigo eso no lo dudes🫂<br>Te amo mucho❤️😘";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    foto.innerHTML = `<img src="img/img1.jpeg">`; // 👈 Cambia por tu foto
    music.play();
    lanzarConfeti();
};

// Corazones flotando
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (16 + Math.random()*20) + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 400);

// Confeti
function lanzarConfeti() {
    for(let i=0;i<80;i++){
        const conf = document.createElement("div");
        conf.className = "confetti";
        conf.style.left = Math.random()*100+"vw";
        conf.style.background = `hsl(${Math.random()*360},100%,60%)`;
        conf.style.animationDuration = (2+Math.random()*2)+"s";
        document.body.appendChild(conf);
        setTimeout(()=>conf.remove(),3000);
    }
}