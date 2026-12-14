import Schema from "../models/Schemas/Schemas.js";

const schemasController = () => {
  // Get all filtered schemas
  const getAllItems = async (req, res) => {
    try {
      // this is a temporary solution
      // I will write the rest in the frontend to complete all the open parts
      const filter = {
        parentFolder: {
          $in: ["Archives", "Projects", "PersonalData"]
        }
      };

      const schemas = await Schema.find(filter);

      res.status(200).json(schemas);
    } catch (error) {
      console.error("Error retrieving schemas:", error);

      res.status(500).json({
        message: error.message
      });
    }
  };

  return {
    getAllItems
  };
};

export default schemasController;
