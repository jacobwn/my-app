import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const favouriteFoods = pgTable("favourite_foods", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
});