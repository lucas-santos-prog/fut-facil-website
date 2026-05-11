import { integer, pgTable, uuid, text, pgEnum } from "drizzle-orm/pg-core";
import { user } from "../../auth-schema";
import { relations } from "drizzle-orm";

export const positionPlayerEnum = pgEnum("position_player", [
  "GK",
  "DEF",
  "MID",
  "ATK",
]);

export const modalityCategory = pgEnum("modality_category", [
  "futsal",
  "futebol",
  "futsete",
  "futebol de areia",
]);

// Player Schema
export const player = pgTable("players", {
  id: uuid("id").defaultRandom().primaryKey(),
  pseudoName: text("pseudo_name"),
  number: integer("number"),
  position: positionPlayerEnum("position_player"),
  userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
  teamId: uuid("team_id").references(() => team.id, {
    onDelete: "cascade",
  }),
});

// Team Schema
export const team = pgTable("team", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  community: text("community"),
  city: text("city"),
  image: text("image"),
  category: modalityCategory("category"),
});

// Team Relations
export const teamRelations = relations(team, ({ many }) => ({
  players: many(player),
}));
// Player Relations
export const playerRelations = relations(player, ({ one }) => ({
  user: one(user, {
    fields: [player.userId],
    references: [user.id],
  }),
  team: one(team, {
    fields: [player.teamId],
    references: [team.id],
  }),
}));
