import dotenv from "dotenv";
import { connectDatabase, resetDatabase } from "../config/db.js";

dotenv.config();

async function seed() {
  await connectDatabase();
  await resetDatabase();
  console.log("Seed complete");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
