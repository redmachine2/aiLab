import { eq } from "drizzle-orm";
import { db } from "../database/client.js";
import { stories } from "../database/schema.js";
import type { StoredStory } from "../models/story.js";

export class StoryRepository {
  save(story: StoredStory) {
    db.insert(stories)
      .values({
        id: story.id,
        idea: story.idea,
        title: story.title,
        summary: story.summary,
        contentJson: story.content
          ? JSON.stringify(story.content)
          : null,
        charactersJson: story.characters
          ? JSON.stringify(story.characters)
          : null,
        createdAt: story.createdAt,
        updatedAt: story.updatedAt
      })
      .run();

    return story;
  }

  get(id: string): StoredStory | undefined {
    const row = db
      .select()
      .from(stories)
      .where(eq(stories.id, id))
      .get();

    if (!row) {
      return undefined;
    }

    return {
      id: row.id,
      idea: row.idea,
      title: row.title ?? undefined,
      summary: row.summary ?? undefined,
      content: row.contentJson
        ? JSON.parse(row.contentJson)
        : undefined,
      characters: row.charactersJson
        ? JSON.parse(row.charactersJson)
        : undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    };
  }

  updateContent(
    id: string,
    content: unknown
  ) {
    db.update(stories)
      .set({
        contentJson: JSON.stringify(content),
        updatedAt: new Date()
      })
      .where(eq(stories.id, id))
      .run();
  }

  updateCharacters(
    id: string,
    characters: unknown
  ) {
    db.update(stories)
      .set({
        charactersJson: JSON.stringify(characters),
        updatedAt: new Date()
      })
      .where(eq(stories.id, id))
      .run();
  }
}
