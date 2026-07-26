import { eq } from "drizzle-orm";
import { db } from "../database/client.js";
import { storyJobs } from "../database/schema.js";
import type { Job } from "../models/job.js";

export class JobRepository {
  save(job: Job) {
    db.insert(storyJobs)
      .values({
        id: job.id,
        storyId: job.storyId,
        type: job.type,
        status: job.status,
        inputJson: job.input
          ? JSON.stringify(job.input)
          : null,
        error: job.error,
        createdAt: job.createdAt,
        updatedAt: job.updatedAt
      })
      .run();

    return job;
  }

  update(
    id: string,
    updates: Partial<Job>
  ) {
    db.update(storyJobs)
      .set({
        status: updates.status,
        error: updates.error,
        updatedAt: new Date()
      })
      .where(eq(storyJobs.id, id))
      .run();
  }

  get(id: string): Job | undefined {
    const row = db
      .select()
      .from(storyJobs)
      .where(eq(storyJobs.id, id))
      .get();

    if (!row) {
      return undefined;
    }

    return {
      id: row.id,
      storyId: row.storyId,
      type: row.type as Job["type"],
      status: row.status as Job["status"],
      input: row.inputJson
        ? JSON.parse(row.inputJson)
        : undefined,
      error: row.error ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    };
  }
}
