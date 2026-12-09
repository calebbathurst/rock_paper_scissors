// src/types-practice.ts
type Choice = "rock" | "paper" | "scissors";

interface Player {
  name: string;
  score: number;
}

// A generic function: works for any type, the type is passed in as T.
function first<T>(items: T[]): T | undefined {
  return items[0];
}

// A typed array of objects.
const players: Player[] = [
  { name: "Caleb", score: 0 },
  { name: "Computer", score: 0 },
];

// A typed function: Choices in, a string out.
function getWinner(a: Choice, b: Choice): string {
  if (a === b) return "It's a draw";
  if (
    (a === "rock" && b === "scissors") ||
    (a === "paper" && b === "rock") ||
    (a === "scissors" && b === "paper")
  ) {
    return "Player wins";
  }
  return "Computer wins";
}

console.log(first(players));
console.log(first(["rock", "paper"]));
console.log(getWinner("rock", "scissors"));
