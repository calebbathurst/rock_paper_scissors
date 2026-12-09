export type Choice = "rock" | "paper" | "scissors";

export const CHOICES: Choice[] = ["rock", "paper", "scissors"];

export function getWinner(a: Choice, b: Choice): string {
  if (a === b) return "It's a draw!";
  if (
    (a === "rock" && b === "scissors") ||
    (a === "paper" && b === "rock") ||
    (a === "scissors" && b === "paper")
  ) {
    return "Player wins";
  }
  return "Computer wins";
}
