import {
  sqliteTable,
  text,
  integer
} from "drizzle-orm/sqlite-core";

export const stories = sqliteTable("stories", {
  id: text("id").primaryKey(),
  title: text("title"),
  summary: text("summary"),
  idea: text("idea").notNull(),
  contentJson: text("content_json"),
  charactersJson: text("characters_json"),
  createdAt: integer("created_at", {
    mode: "timestamp"
  }).notNull(),
  updatedAt: integer("updated_at", {
    mode: "timestamp"
  }).notNull()
});

export const storyJobs = sqliteTable("story_jobs", {
  id: text("id").primaryKey(),
  storyId: text("story_id")
    .notNull()
    .references(() => stories.id),
  type: text("type").notNull(),
  status: text("status").notNull(),
  inputJson: text("input_json"),
  outputJson: text("input_json"),
  error: text("error"),
  createdAt: integer("created_at", {
    mode: "timestamp"
  }).notNull(),
  updatedAt: integer("updated_at", {
    mode: "timestamp"
  }).notNull()
});
