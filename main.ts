import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — a single-pack instant noodle
// upgrade recipe. Deterministic: the same text is written on every run.
const ENTRY = `One Pack, One Seriously Upgraded Bowl

1 pack instant noodles, 1 tsp each soy sauce, chili crisp, rice vinegar, sesame oil, peanut butter. Protein: 60 g sliced chicken thigh. Vegetables: 60 g shredded cabbage, 40 g sliced mushrooms. Egg: 1 egg. Toppings: 1 spring onion, sliced, 1 tsp toasted sesame seeds.

Boil 400 ml water over high heat. Stir in the seasoning packet and the boosters until smooth, 30 seconds. Add chicken and mushrooms; simmer on medium 3 minutes. Add noodles and cabbage; cook 2 minutes. Crack in the egg; cover and poach on low 2 minutes. Rest 1 minute off heat; top with spring onion and sesame seeds.

Variations: Spicy lime: use 1 tbsp lime juice instead of vinegar, plus 1 tsp sriracha. Creamy miso: use 1 tbsp white miso instead of peanut butter, plus 2 tbsp milk.

Tips: 1. Cook noodles 30 seconds under the packet time; they finish in the hot broth. 2. Use only 400 ml water so the broth stays thick. 3. Taste before adding salt; the packet already seasons the bowl.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} characters)`);
