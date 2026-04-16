import express from "express";
import dependencies from "#utils/dependency.js";
import controllers from "#controller/index.js";

const router = express.Router();

const { helloWorld } = controllers(dependencies).testController;

router.post("/", helloWorld); // for creating data
router.get("/", helloWorld); // for fetching data
router.put("/", helloWorld); // for updating data
router.delete("/", helloWorld); // for deleting data

export default router;
