export const CHOICES = ["rock", "paper", "scissors"];

export function getWinner(a, b) {
  if (a === b) return "It's a draw!";
  if (
    (a === "rock" && b === "scissors") ||
    (a === "paper" && b === "rock") ||
    (a === "scissors" && b == "paper")
  ) {
    return "Player Wins";
  }
  return "Computer wins";
}
