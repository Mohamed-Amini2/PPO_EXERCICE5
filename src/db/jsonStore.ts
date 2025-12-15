
import { promises as fs } from "fs";
import path from "path";

function filePath(filename: string): string {
  return path.join(__dirname, "..", "..", "data", filename);
}


export class JsonStore<T> {
  constructor(private filename: string, private defaultValue: T) {}


  async read(): Promise<T> {
    const full = filePath(this.filename);
    try {
      const content = await fs.readFile(full, "utf8");
      return JSON.parse(content) as T;
    } catch (err: any) {
      if (err?.code === "ENOENT") {
        await this.write(this.defaultValue);
        return this.defaultValue;
      }
      throw err;
    }
  }


  async write(value: T): Promise<void> {
    const full = filePath(this.filename);
    await fs.mkdir(path.dirname(full), { recursive: true });
    await fs.writeFile(full, JSON.stringify(value, null, 2), "utf8");
  }
}