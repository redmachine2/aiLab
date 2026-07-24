import fs from "node:fs/promises";
import path from "node:path";

import type { TaskDefinition } from "./TaskDefinition.js";

export class TaskRegistry {

    private readonly tasks =
        new Map<string, TaskDefinition>();


    async initialize(): Promise<void> {

        const taskDirectory =
            path.join(
                process.cwd(),
                "src",
                "tasks"
            );

        const files =
            await fs.readdir(taskDirectory);

        for (const file of files) {

            if (!file.endsWith(".json")) {
                continue;
            }

            const fullPath =
                path.join(taskDirectory, file);

            const json =
                await fs.readFile(
                    fullPath,
                    "utf8"
                );

            const task =
                JSON.parse(json) as TaskDefinition;

            this.tasks.set(
                task.id,
                task
            );
        }
    }


    get(taskId: string): TaskDefinition {

        const task =
            this.tasks.get(taskId);

        if (!task) {
            throw new Error(
                `Unknown task '${taskId}'`
            );
        }

        return task;
    }

}