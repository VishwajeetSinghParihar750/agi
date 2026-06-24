import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function runBash(command: string): Promise<string> {
  try {
    const { stdout, stderr } = await execAsync(command);
    return stdout + stderr;
  } catch (err) {
    return String(err);
  }
}