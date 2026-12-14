//library imports
import mongoose from "mongoose";
import express from "express";

//Generic Controller/router imports
import genericRouter from "./1_generic.router.js";

//Model import
import TechTalks from "../models/TechTalks/TechTalks.js";

const techTalksRouter = genericRouter("techTalks", TechTalks);

export default techTalksRouter;
