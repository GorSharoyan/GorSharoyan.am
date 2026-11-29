import fs from "fs";
import path from "path";

export default function getChildFiles(directory) {
  const files = fs.readdirSync(directory, { withFileTypes: true });

  const modelFiles = [];

  for (const file of files) {
    const fullPath = path.join(directory, file.name);

    if (file.isDirectory()) {
      modelFiles.push(...getChildFiles(fullPath));
    } else if (file.isFile() && file.name.endsWith(".js")) {
      modelFiles.push(fullPath);
    }
  }

  return modelFiles;
}
