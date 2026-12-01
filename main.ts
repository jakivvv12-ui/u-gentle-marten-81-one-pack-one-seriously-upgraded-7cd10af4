import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `One-Pack Miso-Tomato Noodles
Use 1 pack instant noodles + seasoning. Broth boost: 1 tbsp tomato paste, 2 tsp white miso, 1 tsp soy sauce, 1 tsp rice vinegar, 1 tsp chili crisp, 1 tsp sesame oil. Protein: 70 g tofu, cubed. Veg: 60 g mushrooms, 50 g spinach, 40 g peas. Egg: 1 egg. Toppings: 2 tbsp spring onion, 1 tsp sesame seeds, 1 tsp crispy shallots, 1 lime wedge.
1) Medium-high: boil 550 ml water; cook egg 6 min 30 sec, peel in cold water.
2) Medium: fry tofu 3 min until golden; add mushrooms 2 min.
3) Stir tomato paste 30 sec until brick-red; add 450 ml hot water, seasoning, miso, soy, vinegar; simmer 1 min.
4) Add noodles + peas; boil 2 min, loosen strands; spinach 20 sec. Off heat: sesame oil + chili crisp. Bowl, halve egg on top, add toppings + lime.
Variations: swap tofu for 60 g cooked chicken; or add 1 tsp peanut butter + lime for a satay edge.
Tips: cook noodles 30 sec under packet time; add acid last; serve at once with dry toppings so it stays rich, balanced, not soggy.`;

if (entry.trim().length < 1 || entry.length > 1000) {
  throw new Error("entry.txt must be 1-1000 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
