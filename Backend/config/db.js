import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "..", "data.json");

const adapter = new JSONFile(filePath);
const defaultData = { users: [] };

const db = new Low(adapter, defaultData);

// Load the file into memory (creates it with defaultData if it doesn't exist yet)
await db.read();
if (!db.data) {
  db.data = defaultData;
  await db.write();
}

const connectDB = () => {
  console.log(`JSON file database ready: ${filePath}`);
};

export default db;
export { connectDB };
