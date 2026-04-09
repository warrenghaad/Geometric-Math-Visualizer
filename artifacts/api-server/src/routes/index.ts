import { Router, type IRouter } from "express";
import healthRouter from "./health";
import analyzeGeometryRouter from "./analyze-geometry";
import decomposeImageRouter from "./decompose-image";

const router: IRouter = Router();

router.use(healthRouter);
router.use(analyzeGeometryRouter);
router.use(decomposeImageRouter);

export default router;
