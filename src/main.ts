function greet(name: string): string {
  return `Hello, ${name}`;
}

interface Player {
  name: string;
  score: number;
}

type Choice = "rock" | "paper" | "scissors";

const player: Player = { name: "Caleb", score: 0 };
const pick: Choice = "rock";

console.log(greet(player.name));
console.log(pick);
