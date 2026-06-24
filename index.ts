import "dotenv/config";
import { FounderAgent } from "./src/FounderAgent.js";
import { CONSTITUTION } from "./src/constitution.js";
import { readMemory, appendMemory } from "./src/Memory.js";
import { runBash } from "./src/BashTool.js";

const founderA = new FounderAgent("Founder A", CONSTITUTION);
const founderB = new FounderAgent("Founder B", CONSTITUTION);

let lastMessage = "Build a profitable software company.";

while (true) {
  const memory = await readMemory();

  const aResponse = await founderA.think(memory, lastMessage);
  console.log("\n=== Founder A ===\n", aResponse);

  const bResponse = await founderB.think(memory, aResponse);
  console.log("\n=== Founder B ===\n", bResponse);

  try {
    const parsed = JSON.parse(aResponse);

    if (parsed.action?.type === "write_memory") {
      await appendMemory(parsed.action.payload);
    }

    if (parsed.action?.type === "bash") {
      const result = await runBash(parsed.action.payload);
      await appendMemory(
        `COMMAND:\n${parsed.action.payload}\n\nRESULT:\n${result}`,
      );
    }
  } catch {}

  lastMessage = bResponse;
  await new Promise((r) => setTimeout(r, 5000));
}
