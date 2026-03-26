import { Router, type IRouter } from "express";
import healthRouter from "./health";
import analyzeGeometryRouter from "./analyze-geometry";

const router: IRouter = Router();

router.use(healthRouter);
router.use(analyzeGeometryRouter);

export default router;
