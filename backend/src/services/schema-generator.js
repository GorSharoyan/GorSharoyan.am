// Library imports
import path from "path";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import { fileURLToPath, pathToFileURL } from "url";

// Utils imports
import getChildFiles from "../utils/getChildFiles.js";

// Load environment variables
dotenv.config();

const mongoDBSchemas_URI = process.env.mongoDB_Schemas_URI;

// Convert ES Module URL to file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to models folder
const modelsPath = path.join(__dirname, "../models");

export default async function generateSchemas() {
  // Validate environment variables
  if (!mongoDBSchemas_URI) {
    throw new Error("Schemas database URI is missing!");
  }

  // Create MongoDB client
  const clientSchemas = new MongoClient(mongoDBSchemas_URI);

  try {
    // Step 1: Connect to Schemas database
    await clientSchemas.connect();

    // Step 2: Access Schemas database
    const dbSchemas = clientSchemas.db("Schemas");

    // Step 3: Discover all model files recursively
    const modelFiles = getChildFiles(modelsPath);

    // Step 4: Iterate through discovered model files
    for (const file of modelFiles) {
      // Step 5: Dynamically import each model
      const modelModule = await import(pathToFileURL(file).href);

      const model = modelModule.default;

      // Step 6: Validate Mongoose model
      if (!model?.schema) continue;

      // Step 7: Determine database from parent folder
      const relativePath = path.relative(modelsPath, file);
      const pathParts = relativePath.split(path.sep);

      const parentFolder = pathParts[0];

      const database =
        pathParts.length > 1 ? pathParts[0] : model.db?.name || "default";

      // Step 8: Extract Mongoose schema
      const schemaObj = model.schema.obj;

      // Step 9: Convert schema fields into frontend-safe JSON
      const fields = Object.entries(schemaObj).map(([key, value]) => {
        let type = value.type?.name?.toLowerCase() || "string";

        if (value.enum) type = "select";

        return {
          name: key,
          type,
          label: key.charAt(0).toUpperCase() + key.slice(1),
          required: !!value.required,
          options: value.enum || []
        };
      });

      // Step 10: Prepare schema document
      const schemaDoc = {
        parentFolder,
        database,
        collection: model.collection.name,
        fields
      };

      // Step 11: Synchronize schema with MongoDB
      await dbSchemas.collection("schemas").updateOne(
        {
          database,
          collection: model.collection.name
        },
        {
          $set: schemaDoc
        },
        {
          upsert: true
        }
      );

      console.log(
        `Schema for '${database}.${model.collection.name}' synced successfully!`
      );
    }
  } catch (err) {
    console.error("Error generating schemas:", err);
  } finally {
    // Close database connection
    await clientSchemas.close();
  }
}
