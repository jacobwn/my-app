export * from "./auth-schema";
import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const favouriteFoods = pgTable("favourite_foods", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
});

export const houses = pgTable("houses", {
  id: serial("id").primaryKey(),
  ownerId: text("owner_id").notNull(), // the Better Auth user id
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const houseImages = pgTable("house_images", {
  id: serial("id").primaryKey(),
  houseId: integer("house_id")
    .notNull()
    .references(() => houses.id, { onDelete: "cascade" }),
  key: text("key").notNull(),                   // the bucket key
  status: text("status").notNull().default("pending"),
  position: integer("position").notNull().default(0), // display order
  createdAt: timestamp("created_at").defaultNow().notNull(),
});