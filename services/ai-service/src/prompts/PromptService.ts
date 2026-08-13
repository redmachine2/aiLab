import fs from "node:fs/promises";
import path from "node:path";

export class PromptService {

    async render(
        templateName: string,
        values: Record<string, unknown>
    ): Promise<string> {
      console.log("values", values);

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
          const replacement =
            typeof value === "object"
              ? JSON.stringify(value, null, 2)
              : String(value);

          template = template.replaceAll(
            `{{${key}}}`,
            replacement
          );
        }

        console.log(template);
        console.log("END OF TEMPLATE")
        return template;
    }

}
