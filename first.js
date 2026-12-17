(() => {
  const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  const CHOICES = Object.keys(BEATS);

  let playerScore = 0;
  let computerScore = 0;

  const playerScoreEl = document.getElementById("player-score");
  const computerScoreEl = document.getElementById("computer-score");
  const messageEl = document.getElementById("message");

  function playRound(player) {
    const computer = CHOICES[Math.floor(Math.random() * CHOICES.length)];

    if (player === computer) {
      messageEl.textContent = `tie, both chose ${player}`;
    } else if (BEATS[player] === computer) {
      playerScore++;
      messageEl.textContent = `you win, ${player} beats ${computer}`;
    } else {
      computerScore++;
      messageEl.textContent = `you lose, ${computer} beats ${player}`;
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
  }

  document.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.addEventListener("click", () => playRound(btn.dataset.choice));
  });
})();