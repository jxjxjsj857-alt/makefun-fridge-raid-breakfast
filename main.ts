// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (must be UTF-8 text, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

// Protein estimate (honest rough figures): 2 eggs ~12 g + 40 g oats ~5 g
// + 30 g cheddar ~7.5 g + 1 slice bread ~4 g + frozen veg ~1.5 g = ~30 g.
// Cost estimate: eggs ~$0.50 + oats ~$0.10 + cheddar ~$0.30 + veg ~$0.15
// + bread ~$0.10 + butter ~$0.05 = ~$1.20, well under the $5 brief.
const recipe = `The Dorm Hero: One-Pan Cheesy Egg & Oat Scramble
Serves 1 - 10 minutes - about 30 g protein - about $1.20 a serving

Ingredients
- 2 eggs
- 40 g rolled oats
- 30 g grated cheddar
- 1 handful (80 g) frozen mixed veg
- 1 slice of bread
- 1 tsp butter or oil
- Salt, pepper and a pinch of chilli flakes

Steps
1. Beat the eggs with the oats, cheddar, salt and pepper, then leave for 1 minute so the oats soften and the scramble turns creamy, not gritty.
2. Toast the bread in the dry pan over medium heat, about 1 minute a side, then set it aside.
3. Melt the butter in the same pan, tip in the frozen veg and fry for 2 minutes until soft and steaming.
4. Pour in the egg mixture and stir gently for 2-3 minutes until just set and creamy.
5. Pile the scramble on the toast, scatter chilli flakes over, season to taste, and eat it hot.
`;

const text = recipe.trim() + "\n";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} chars is outside the 1-1000 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
