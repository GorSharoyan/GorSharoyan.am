//library imports
import mongoose from "mongoose";

//Database imports
import { connectToTechTalksDataDb } from "../../config/database.js";

const techTalksSchema = new mongoose.Schema(
  {
    Title: {
      type: "string",
      required: true
    },
    Body: {
      type: "string",
      required: true
    },
    Sphere: {
      type: "string",
      required: true
    },
    Date: {
      type: Date,
      required: true
    }
  },
  {
    versionKey: false, // removes __v
    timestamps: false // uncomment if you want createdAt / updatedAt
  }
);

const TechTalks = connectToTechTalksDataDb.model("techTalks", techTalksSchema);

export default TechTalks;
