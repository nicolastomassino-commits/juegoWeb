const root = document.getElementById("game-root");

// Banco de datos de "Boludle"
const challenges = [
  { 
    number: 30, 
    hint1: "En Argentina, es una temperatura típica de una tarde de enero.", 
    hint2: "Es el resultado de: $\\int_{0}^{5} 12x \\, dx$ (mentira, es simplemente $10 \\times 3$)" 
  },
  { 
    number: 22, 
    hint1: "El número del 'Loco' en la quiniela.", 
    hint2: "Es el resultado de la raíz cuadrada de 484." 
  },
  { 
    number: 10, 
    hint1: "El número que llevó el más grande en México 86.", 
    hint2: "Es el valor de $x$ en: $2x + 5 = 25$" 
  },
  { 
    number: 60, 
    hint1: "Los minutos que tiene una hora.", 
    hint2: "Es el resultado de: $\\sum_{n=1}^{5} 4n$" 
  },
  { 
    number: 15, 
    hint1: "La edad de la fiesta que paraliza a las familias argentinas.", 
    hint2: "Es el valor de $\\frac{45}{3}$" 
  }
];

root.innerHTML = `
  <div class="game-card">
    <h2>Boludle: Adivinanza Criolla 🎯</h2>
    <p id="hint-display" style="background: #1e293b; padding: 10px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #3b82f6;">
      <strong>Pista:</strong> <span id="current-hint"> Cargando... </span>
    </p>

    <div class="game-controls">
      <input id="guess-input" type="number" min="1" max="100" placeholder="Tu número..." />
      <button id="guess-btn">Probar</button>
    </div>

    <p id="feedback" class="feedback">¿Qué número decís que es?</p>
    <p id="attempts" class="attempts">Intentos: 0</p>

    <button id="reset-btn" class="reset-btn">Otra palabra/número</button>
  </div>
`;

let currentChallenge = {};
let attempts = 0;

const input = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const feedback = document.getElementById("feedback");
const attemptsLabel = document.getElementById("attempts");
const resetBtn = document.getElementById("reset-btn");
const hintText = document.getElementById("current-hint");

// Iniciar juego
initGame();

guessBtn.addEventListener("click", handleGuess);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});
resetBtn.addEventListener("click", initGame);

function initGame() {
  // Seleccionar un desafío al azar
  currentChallenge = challenges[Math.floor(Math.random() * challenges.length)];
  attempts = 0;
  
  attemptsLabel.textContent = "Intentos: 0";
  feedback.textContent = "¡Nueva pista disponible!";
  feedback.style.color = "#e5e7eb";
  hintText.textContent = currentChallenge.hint1; // Mostrar primera pista
  
  input.disabled = false;
  guessBtn.disabled = false;
  input.value = "";
  input.focus();
}

function handleGuess() {
  const value = Number(input.value);

  if (!value || value < 1 || value > 100) {
    feedback.textContent = "Dale, poné un número entre 1 y 100.";
    feedback.style.color = "#f97316";
    return;
  }

  attempts++;
  attemptsLabel.textContent = `Intentos: ${attempts}`;

  if (value === currentChallenge.number) {
    feedback.textContent = `¡GOL! Era el ${currentChallenge.number}. 👏`;
    feedback.style.color = "#22c55e";
    input.disabled = true;
    guessBtn.disabled = true;
  } else {
    // Lógica de ayuda
    const diff = Math.abs(value - currentChallenge.number);
    let ayuda = value < currentChallenge.number ? "Es más alto ⬆️" : "Es más bajo ⬇️";
    
    if (diff <= 5) ayuda += " (¡Estás ardiendo! 🔥)";
    else if (diff <= 15) ayuda += " (Estás cerca...)";

    feedback.textContent = ayuda;
    feedback.style.color = "#fbbf24";

    // Si llega a 3 intentos y falla, tirar la pista matemática
    if (attempts === 3) {
      hintText.innerHTML = `<strong>Pista Extra:</strong> ${currentChallenge.hint2}`;
      hintText.style.color = "#60a5fa";
    }
  }

  input.value = "";
  input.focus();
}