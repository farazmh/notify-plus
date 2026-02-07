import fs from "fs";
import path from "path";

export const renderTemplate = (templateName: string, variables: Record<string, string>) => {
  const filePath = path.join(__dirname, "../../templates", `${templateName}.html`);

  let template = fs.readFileSync(filePath, "utf-8");

  for (const key in variables) {
    const value = variables[key];
    template = template.replace(new RegExp(`{{${key}}}`, "g"), value);
  }

  return template;
};
