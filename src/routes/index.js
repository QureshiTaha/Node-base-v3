import testingRoutes from "./testing.routes.js";

import { Router } from "express";

const router = Router();

router.use("/testing", testingRoutes);

export default router;