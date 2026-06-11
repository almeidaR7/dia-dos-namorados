// ================================
// LOADER
// ================================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 1000);
        }

    }, 3000);

});

// ================================
// ENTRADA + MÚSICA
// ================================

const enterBtn = document.getElementById("enterBtn");
const musica = document.getElementById("musica");
const welcome = document.getElementById("welcome");

if (enterBtn) {

    enterBtn.addEventListener("click", () => {

        if (musica) {

            musica.volume = 0.5;

            musica.play().catch(() => {});

        }

        welcome.style.opacity = "0";

        setTimeout(() => {

            welcome.style.display = "none";

        }, 1000);

    });

}

// ================================
// CONTADOR
// ================================

const dataNamoro = new Date("2026-04-11T00:00:00");

function atualizarContador() {

    const agora = new Date();

    let diferenca = agora - dataNamoro;

    if (diferenca < 0) {

        document.getElementById("contador").innerHTML = `
            <div class="box">
                <div class="texto">
                    Nosso contador começará em
                    11/04/2026 ❤️
                </div>
            </div>
        `;

        return;
    }

    const segundos = Math.floor(diferenca / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);

    const anos = Math.floor(dias / 365);
    const meses = Math.floor((dias % 365) / 30);
    const diasRestantes = (dias % 365) % 30;

    document.getElementById("contador").innerHTML = `

        <div class="box">
            <div class="numero">${anos}</div>
            <div class="texto">Anos</div>
        </div>

        <div class="box">
            <div class="numero">${meses}</div>
            <div class="texto">Meses</div>
        </div>

        <div class="box">
            <div class="numero">${diasRestantes}</div>
            <div class="texto">Dias</div>
        </div>

        <div class="box">
            <div class="numero">${horas % 24}</div>
            <div class="texto">Horas</div>
        </div>

        <div class="box">
            <div class="numero">${minutos % 60}</div>
            <div class="texto">Minutos</div>
        </div>

        <div class="box">
            <div class="numero">${segundos % 60}</div>
            <div class="texto">Segundos</div>
        </div>

    `;

}

setInterval(atualizarContador, 1000);
atualizarContador();

// ================================
// TEXTO DIGITANDO
// ================================

const frases = [

    "Meu lugar favorito sempre será ao seu lado ❤️",
    "Você é a melhor parte dos meus dias ❤️",
    "Meu futuro favorito tem você nele ❤️",
    "Eu escolheria você todos os dias ❤️"

];

let fraseAtual = 0;
let letraAtual = 0;

const typing = document.getElementById("typing-text");

function escrever() {

    if (!typing) return;

    typing.innerHTML =
        frases[fraseAtual].substring(0, letraAtual);

    letraAtual++;

    if (letraAtual > frases[fraseAtual].length) {

        setTimeout(() => {

            letraAtual = 0;

            fraseAtual++;

            if (fraseAtual >= frases.length) {
                fraseAtual = 0;
            }

        }, 2000);

    }

}

setInterval(escrever, 100);

// ================================
// ENVELOPE
// ================================

const envelope = document.getElementById("envelope");
const carta = document.getElementById("cartaSection");

if (envelope) {

    envelope.addEventListener("click", () => {

        carta.style.display = "block";

        carta.scrollIntoView({
            behavior: "smooth"
        });

        criarExplosaoCoracoes();

    });

}

// ================================
// CHUVA DE CORAÇÕES
// ================================

function criarCoracao() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 25 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 4 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(criarCoracao, 400);

// ================================
// GALERIA MODAL
// ================================

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".gallery-item img")
.forEach(img => {

    img.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = img.src;

    });

});

if (closeModal) {

    closeModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

if (modal) {

    modal.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

// ================================
// BOTÃO SURPRESA
// ================================

const surpresaBtn =
document.getElementById("surpresaBtn");

if (surpresaBtn) {

    surpresaBtn.addEventListener("click", () => {

        criarExplosaoCoracoes();

        alert(
            "❤️ Sarah ❤️\n\nVocê é meu maior presente.\n\nCom amor,\nRaphael ❤️"
        );

    });

}

// ================================
// EXPLOSÃO DE CORAÇÕES
// ================================

function criarExplosaoCoracoes() {

    for (let i = 0; i < 80; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";

        heart.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        heart.style.zIndex = "999999";

        const x =
            (Math.random() - 0.5) * 1000;

        const y =
            (Math.random() - 0.5) * 1000;

        document.body.appendChild(heart);

        heart.animate(

            [

                {
                    transform:
                        "translate(0,0)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(${x}px,${y}px)`,
                    opacity: 0
                }

            ],

            {
                duration: 2500,
                easing: "ease-out"
            }

        );

        setTimeout(() => {

            heart.remove();

        }, 2500);

    }

}

// ================================
// FOGOS SIMPLES
// ================================

const canvas =
document.getElementById("fireworks");

if (canvas) {

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    });

}   