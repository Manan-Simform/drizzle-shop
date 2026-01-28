import { drizzle } from "drizzle-orm/sqlite3";
import Database from "sqlite3";
import * as schema from "./schema";

const sqlite = new Database.Database("./data/dev.sqlite3");
export const db = drizzle(sqlite, { schema });
