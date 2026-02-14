const yuriet = document.getElementById("yuriet");
const danita = document.getElementById("danita");
const ella = document.getElementById("ella");

const globo = document.getElementById("globo");
const tu = document.getElementById("tu");
const edificio = document.getElementById("edificio_cena");
const game = document.getElementById("game");

const musica = document.getElementById("musica");

const playlist = [
  "assets/audio/musica.mp3",
  "assets/audio/musica2.mp3",
  "assets/audio/musica3.mp3"
];

let pistaActual = 0;
let musicaIniciada = false;

function reproducirPista(index) {
  musica.src = playlist[index];
  musica.volume = 0.25; // volumen suave
  musica.play().catch(() => {});
}

musica.addEventListener("ended", () => {
  pistaActual = (pistaActual + 1) % playlist.length;
  reproducirPista(pistaActual);
});



let escenaActual = "bote";
let dialogoPaso = 0;
let guiaIndex = 0;
let indiceYoCena = 0;
let pasoCena = 0;
let modalAbierto = false;
let esperandoNotaHabitacion = false;
let ignorarProximoClick = false;

/* ================= TEXTOS ================= */

const textosBote = [
  "Desde el primer día supe que contigo quería vivir todas mis aventuras…",
  "¿Me acompañarías esta noche en una velada inolvidable? Si es así… mira a tu alrededor 💫"
];

const textosGuiaDestino = [
  "Si quieres continuar… busca a lo lejos nuestro destino romántico ✨",
  "Sigue buscando… siento que está justo frente a nosotros.",
  "Marca dónde quieres que te lleve esta noche 💕"
];

const textosElla = [
  "Esta noche estás más hermosa que nunca…",
  "Te noto emocionada… si quieres saber más, pregúntame 💕",
  "Me encanta verte así… tan cerca.",
  "Hay algo que quiero decirte… creo que sabes dónde tocar."
];

const textosEllaCena = [
  "No puedo dejar de mirarte… estás preciosa esta noche.",
  "Me encanta verte sonreír así…",
  "Creo que hay algo esperándote muy cerca…",
  "Sigue explorando, amor… siento que falta un detalle."
];

const textosYoCena = [
  "No sabes lo feliz que me hace estar aquí contigo…",
  "Esta noche se siente especial, ¿no lo crees?",
  "Cada momento contigo confirma que eres el amor de mi vida.",
  "Siento que estamos viviendo algo único…"
];

const mensajesError = [
  "Estoy aquí… muy cerquita de ti.",
  "No es eso todavía, pero confía en mí 💕",
  "Sigue tu intuición… estás muy cerca.",
  "Casi… siento que falta un pequeño detalle."
];

const pistasAsiento = [
  "Tal vez deberías mirar un poco más cerca de ti…",
  "¿Has notado tu asiento?",
  "A veces los mensajes más importantes están justo donde te sientas 💕"
];

/* ================= ESCENA 1 ================= */

tu.addEventListener("click", () => {
  if (dialogoPaso < textosBote.length) {
    mostrarGlobo(textosBote[dialogoPaso], tu);
    dialogoPaso++;
  } else {
    mostrarGlobo(textosGuiaDestino[guiaIndex], tu);
    guiaIndex = (guiaIndex + 1) % textosGuiaDestino.length;
  }
});

ella.addEventListener("click", () => {
  const t = textosElla[Math.floor(Math.random() * textosElla.length)];
  mostrarGlobo(t, tu);
});

edificio.addEventListener("click", () => {
  if (dialogoPaso >= 2) {
    cambiarEscenaCena();
  } else {
    mostrarGlobo("Siento que el lugar perfecto aún no lo has encontrado…", tu);
  }
});

/* ================= ESCENA 2 ================= */

danita.addEventListener("click", () => {
  if (escenaActual !== "cena") return;
  const t = textosEllaCena[Math.floor(Math.random() * textosEllaCena.length)];
  mostrarGlobo(t, yuriet);
});

yuriet.addEventListener("click", () => {
  if (escenaActual !== "cena") return;
  mostrarGlobo(textosYoCena[indiceYoCena], yuriet);
  indiceYoCena = (indiceYoCena + 1) % textosYoCena.length;
});

/* ================= GLOBO ================= */

function mostrarGlobo(texto, elemento) {
  globo.textContent = texto;
  globo.classList.remove("hidden");

  if (escenaActual === "habitacion") {
    globo.classList.add("sin-flecha");
    globo.style.left = "50%";
    globo.style.top = "65%";
    globo.style.transform = "translateX(-50%)";
    return;
  }

  globo.classList.remove("sin-flecha");
  globo.style.transform = "none";

  const r = elemento.getBoundingClientRect();
  const g = game.getBoundingClientRect();
  const b = globo.getBoundingClientRect();

  globo.style.left = (r.left - g.left + r.width / 2 - b.width / 2) + "px";
  globo.style.top = (r.top - g.top - b.height - 15) + "px";
}

/* ================= ESCENAS ================= */

function cambiarEscenaCena() {
  globo.classList.add("hidden");
  setEscena("cena");
}

function setEscena(nombre) {
  escenaActual = nombre;

  if (nombre === "bote") {
    game.style.backgroundImage = "url('assets/fondos/bote.jpg')";
    toggleGrupo("cena", false);
    tu.classList.remove("gone");
    ella.classList.remove("gone");
    edificio.classList.remove("gone");
    document.getElementById("diaAmor").classList.add("gone");
  }

  if (nombre === "cena") {
    game.style.backgroundImage = "url('assets/fondos/cena.jpg')";
    toggleGrupo("cena", true);
    tu.classList.add("gone");
    ella.classList.add("gone");
    edificio.classList.add("gone");
    pasoCena = 0;
    document.getElementById("diaAmor").classList.add("gone");
  }

  if (nombre === "habitacion") {
    game.style.backgroundImage = "url('assets/fondos/habitacion.jpg')";
    toggleGrupo("cena", false);

    document.getElementById("diaAmor").classList.add("gone");

    setTimeout(() => {
      mostrarGlobo(
        "Esta noche no termina aquí… Quiero compartir contigo cada amanecer.\n\nMi Cielo, tu belleza se incrementa con cada año que cumples \n\n(toca aquí para continuar)",
        tu
      );
    }, 300);
  }

if (nombre === "amanecer") {
  game.style.backgroundImage = "url('assets/fondos/amanecer.jpg')";
  toggleGrupo("cena", false);

  musica.volume = 0.18;

  document.getElementById("diaAmor").classList.remove("gone");
}


}

function toggleGrupo(clase, show) {
  document.querySelectorAll("." + clase).forEach(el =>
    show ? el.classList.remove("gone") : el.classList.add("gone")
  );
}

/* ================= OBJETOS CENA ================= */

const ordenCena = ["flores", "lampara", "nota", "eiffel", "vino", "balcon"];

const dataCena = {
  flores: {
    globo: "Para ti… porque cada día contigo merece flores.",
    notaImg: "assets/notas/flores_nota.png",
    notaText: "Gracias por llenar mi vida de colores, amor."
  },
  lampara: {
    globo: "Que esta luz nos recuerde todas las noches que aún nos quedan por compartir.",
    notaImg: "assets/notas/lampara_nota.jpg",
    notaText: "Mientras exista esta luz, nunca caminaremos en la oscuridad."
  },
  nota: {
    globo: "Incluso cuando no me ves, siempre estoy pensando en ti.",
    notaImg: "assets/notas/asiento_nota.png",
    notaText: "Eres mi lugar seguro, incluso cuando no estoy a tu lado."
  },
  eiffel: {
    globo: "Bajo esta luna y frente a París… quiero decirte algo importante.",
    notaImg: "assets/notas/luna_nota.jpg",
    notaText: "Mi amor por ti es tan grande como el cielo que nos cubre."
  },
  vino: {
    globo: "Brindo por nosotros, por lo que somos… y por todo lo que seguimos construyendo juntos.",
    notaImg: "assets/notas/vino_anillo.jpg",
    notaText: "Te elijo hoy, mañana y todos los días de mi vida."
  },
  balcon: {
    globo: "Acompáñame… quiero mostrarte algo más.",
    notaImg: "assets/notas/habitacion_nota.png",
    notaText: "Contigo, cada noche es hogar."
  }
};

["flores","lampara","nota","eiffel","vino","balcon"].forEach(id => {
  document.getElementById(id).addEventListener("click", () => onClickObjetoCena(id));
});

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");
const modalCard = document.querySelector(".modal-card");

function onClickObjetoCena(id) {
  if (escenaActual !== "cena" || modalAbierto) return;

  const esperado = ordenCena[pasoCena];

  if (id !== esperado) {
    mostrarGlobo(
      esperado === "nota"
        ? pistasAsiento[Math.floor(Math.random() * pistasAsiento.length)]
        : mensajesError[Math.floor(Math.random() * mensajesError.length)],
      yuriet
    );
    return;
  }

  const info = dataCena[id];

if (id === "balcon") {
  mostrarGlobo(info.globo, yuriet);

  // preparar siguiente clic (no este)
  esperandoNotaHabitacion = true;
  ignorarProximoClick = true;

  pasoCena++;
  return;
}


  mostrarGlobo(info.globo, yuriet);
  abrirModal(info.notaImg, info.notaText);
  pasoCena++;
}

/* ================= MODAL ================= */

function abrirModal(img, texto) {
  modalAbierto = true;
  modalImg.src = img;
  modalText.textContent = texto;
  modal.classList.remove("hidden");
}

function cerrarModal() {
  modal.classList.add("hidden");
  modalAbierto = false;

  if (escenaActual === "cena" && pasoCena >= ordenCena.length) {
    setEscena("habitacion");
  }
}

modalCard.addEventListener("click", cerrarModal);
modal.addEventListener("click", e => {
  if (e.target === modal) cerrarModal();
});

/* ================= SIGUIENTE CLIC TRAS BALCÓN ================= */

game.addEventListener("click", () => {
  // ignorar el mismo clic que activó el balcón
  if (ignorarProximoClick) {
    ignorarProximoClick = false;
    return;
  }

  if (!esperandoNotaHabitacion || modalAbierto) return;

  const info = dataCena["balcon"];
  abrirModal(info.notaImg, info.notaText);
  esperandoNotaHabitacion = false;
});


/* ================= HABITACIÓN → AMANECER ================= */

globo.addEventListener("click", () => {
  if (escenaActual === "habitacion") {
    globo.classList.add("hidden");
    setEscena("amanecer");
  }
});

document.addEventListener("click", () => {
  if (!musicaIniciada) {
    reproducirPista(pistaActual);
    musicaIniciada = true;
  }
});


