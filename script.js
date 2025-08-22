let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const userGuess = parseInt(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  attempts++;
  document.getElementById("attempts").textContent = attempts;

  if (userGuess === secretNumber) {
    message.textContent = `🎉 Correct! The number was ${secretNumber}`;
    message.style.color = "green";
  } else if (userGuess < secretNumber) {
    message.textContent = "Too low! Try again.";
    message.style.color = "blue";
  } else if (userGuess > secretNumber) {
    message.textContent = "Too high! Try again.";
    message.style.color = "orange";
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("attempts").textContent = attempts;
  document.getElementById("message").textContent = "";
  document.getElementById("guessInput").value = "";
}
