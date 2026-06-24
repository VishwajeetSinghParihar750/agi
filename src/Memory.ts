import fs from "fs/promises";

const MEMORY_FILE = "./company/memory.md";

export async function readMemory() {
  try {
    return await fs.readFile(MEMORY_FILE, "utf8");
  } catch {
    return "";
  }
}

export async function appendMemory(text: string) {
  await fs.appendFile(MEMORY_FILE, "\n" + text + "\n");
}