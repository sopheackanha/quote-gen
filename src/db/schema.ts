import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const quotes = pgTable('quotes', {
  id: serial('id').primaryKey(),
  text: text('text').notNull(),
  author: text('author').notNull(),
});

export type Quote = typeof quotes.$inferSelect;