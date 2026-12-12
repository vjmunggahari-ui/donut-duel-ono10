// A tiny standalone entry writer.
// It keeps the payload in one place, sanity-checks its size,
// prepares the destination folder when needed, and stores the bytes.

import * as nodeFs from "node:fs";

const destinationFolder = "/output";
const destinationFile = "/output/entry.txt";
const smallestAllowed = 1;
const largestAllowed = 1000;

const payload = `Brown-Butter Cardamom Donuts (makes 12)
Dough: 420g bread flour, 50g sugar, 7g instant yeast, 6g fine salt, 1 tsp ground cardamom, 180ml warm milk (40°C), 2 large eggs, 60g melted brown butter, 1 tsp vanilla.
Glaze: 200g icing sugar, 3 tbsp honey, 2-3 tbsp milk, 1/4 tsp fine salt.
1. Whisk flour, sugar, yeast, salt and cardamom. Add milk, eggs, brown butter and vanilla; knead 8 minutes until smooth, elastic and slightly tacky.
2. Cover and proof 1 hour at 24-26°C, until doubled.
3. Roll 1.5cm thick. Cut 8cm rounds with 3cm holes; rest on a floured tray 30 minutes, until puffy.
4. Heat 1 litre neutral oil to 175°C. Fry 60-75 seconds per side until deep golden; drain on a rack 2 minutes.
5. Whisk glaze until it falls in thick ribbons. Dip warm donuts, let set 5 minutes. Best within 2 hours.`;

function tallySymbols(value) {
  // Spreading a string walks it by code point, so astral
  // characters count once instead of as two surrogate halves.
  let runningTotal = 0;
  for (const symbol of value) {
    void symbol;
    runningTotal += 1;
  }
  return runningTotal;
}

function looksEmpty(value) {
  if (value.length === 0) {
    return true;
  }
  return value.trim().length === 0;
}

function guardPayload(value) {
  if (typeof value !== "string") {
    throw new Error("payload must be a string");
  }
  if (looksEmpty(value)) {
    throw new Error("payload must contain visible characters");
  }
  const measured = tallySymbols(value);
  if (measured < smallestAllowed) {
    throw new Error("payload is below the minimum size");
  }
  if (measured > largestAllowed) {
    throw new Error("payload exceeds the maximum size");
  }
  return measured;
}

function prepareFolder(folderPath) {
  const alreadyThere = nodeFs.existsSync(folderPath);
  if (alreadyThere) {
    return false;
  }
  nodeFs.mkdirSync(folderPath, { recursive: true });
  return true;
}

function storePayload(filePath, value) {
  nodeFs.writeFileSync(filePath, value, "utf8");
}

function describeRun(measured, folderCreated) {
  const folderNote = folderCreated ? "created" : "already present";
  return `wrote ${measured} code points; folder ${folderNote}`;
}

function verifyStored(filePath, expected) {
  const retrieved = nodeFs.readFileSync(filePath, "utf8");
  if (retrieved !== expected) {
    throw new Error("stored content does not match the payload");
  }
  const expectedBytes = Buffer.from(expected, "utf8");
  const retrievedBytes = nodeFs.readFileSync(filePath);
  if (!retrievedBytes.equals(expectedBytes)) {
    throw new Error("stored bytes do not match the payload bytes");
  }
  return retrievedBytes.length;
}

function run() {
  const measured = guardPayload(payload);
  const folderCreated = prepareFolder(destinationFolder);
  storePayload(destinationFile, payload);
  verifyStored(destinationFile, payload);
  const summary = describeRun(measured, folderCreated);
  console.log(summary);
}

run();
