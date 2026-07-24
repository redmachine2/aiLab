import fs from "node:fs/promises";
import path from "node:path";

export class PromptService {

    async render(
        templateName: string,
        values: Record<string, unknown>
    ): Promise<string> {

        const file =
            path.join(
                process.cwd(),
                "src",
                "prompts",
                "templates",
                `${templateName}.md`
            );

        let template =
            await fs.readFile(
                file,
                "utf8"
            );

        for (const [key, value] of Object.entries(values)) {

            template =
                template.replaceAll(
                    `{{${key}}}`,
                    String(value)
                );
        }

        console.log(template);
        return template;
    }

}