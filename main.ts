import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = `Brown-Butter Cardamom Donuts (makes 12)
Dough: 420g bread flour, 50g sugar, 7g instant yeast, 6g fine salt, 1 tsp ground cardamom, 180ml warm milk (40°C), 2 large eggs, 60g melted brown butter, 1 tsp vanilla.
Glaze: 200g icing sugar, 3 tbsp honey, 2-3 tbsp milk, 1/4 tsp fine salt.
1. Whisk flour, sugar, yeast, salt and cardamom. Add milk, eggs, brown butter and vanilla; knead 8 minutes until smooth, elastic and slightly tacky.
2. Cover and proof 1 hour at 24-26°C, until doubled.
3. Roll 1.5cm thick. Cut 8cm rounds with 3cm holes; rest on a floured tray 30 minutes, until puffy.
4. Heat 1 litre neutral oil to 175°C. Fry 60-75 seconds per side until deep golden; drain on a rack 2 minutes.
5. Whisk glaze until it falls in thick ribbons. Dip warm donuts, let set 5 minutes. Best within 2 hours.`;

const count = [...text].length;
if (count < 1 || count > 1000 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 characters and not whitespace-only; got ${count}`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry text");
}
