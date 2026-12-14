//Library imports
import express from "express";

//controller imports
import schemasController from "../controllers/schemas.controller.js";

const schemasRouter = () => {
  const router = express.Router();
  const controller = schemasController();

  // This syntax is dedicated to getAll items from the DB taking into the consideration the filters
  if (controller.getAllItems) {
    router.get("/", controller.getAllItems);
  }

  return router;
};

export default schemasRouter;

