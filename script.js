const sobre = document.getElementById("sobre");
const musica = document.getElementById("musica");
const cupido = document.querySelector(".cupido");

/* Corazones suaves constantes */
function corazonSuave(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "♥️";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = (Math.random()*3+4)+"s";
    heart.style.fontSize = (Math.random()*15+15)+"px";
    document.body.appendChild(heart);
    setTimeout(()=>{heart.remove();},7000);
}

setInterval(corazonSuave,500);


/* Lluvia intensa */
function lluviaIntensa(){
    for(let i=0;i<50;i++){
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.animationDuration = (Math.random()*2+2)+"s";
        heart.style.fontSize = (Math.random()*25+20)+"px";
        document.body.appendChild(heart);
        setTimeout(()=>{heart.remove();},5000);
    }
}


/* CLICK PRINCIPAL */
sobre.addEventListener("click",()=>{

    musica.play();

    // 1️⃣ Cupido baja suavemente
    cupido.style.transition = "transform 1.5s ease";
    cupido.style.transform = "translateY(120px)";

    // 2️⃣ Lluvia intensa
    lluviaIntensa();

    // 3️⃣ Animación del sobre (desaparece suave)
    setTimeout(()=>{
        sobre.style.transition = "opacity 1s ease, transform 1s ease";
        sobre.style.opacity = "0";
        sobre.style.transform = "scale(1.3)";
    },1000);

    // 4️⃣ Transición fondo suave
    setTimeout(()=>{
        document.body.style.transition = "background 1.5s ease";
        document.body.style.background = "linear-gradient(135deg,#ff6fa5,#ff1493)";
    },1500);

    // 5️⃣ Redirección final
    setTimeout(()=>{
        window.location.href="pagina2.html";
    },3000);

});
