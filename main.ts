// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (must be UTF-8 text, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `The Dorm Hero: One-Pan Cheesy Egg & Oat Scramble
Serves 1 - 10 minutes - about 30 g protein per serving

Ingredients
- 2 eggs
- 40 g rolled oats
- 30 g grated cheddar
- 1 handful (80 g) frozen mixed veg
- 1 slice of bread
- 1 tsp butter or oil
- Salt, pepper and a pinch of chilli flakes

Steps
1. Melt the butter in a pan over medium heat, tip in the frozen veg and fry for 2 minutes until soft and steaming.
2. Beat the eggs with the oats, cheddar, salt and pepper.
3. Pour into the pan and stir gently for 2-3 minutes until just set and creamy.
4. Toast the bread while the eggs finish, then pile the scramble on top.
5. Scatter chilli flakes over, season to taste, and eat it hot.
`;

const text = recipe.trim() + "\n";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} chars is outside the 1-1000 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
