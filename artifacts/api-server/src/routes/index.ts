import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";
import documentsRouter from "./documents";
import caRouter from "./ca";
import lexpulseRouter from "./lexpulse";
import stocksRouter from "./stocks";
import legalRouter from "./legal";
import aiRouter from "./ai";
import usersRouter from "./users";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(dashboardRouter);
router.use(documentsRouter);
router.use(caRouter);
router.use(lexpulseRouter);
router.use(stocksRouter);
router.use(legalRouter);
router.use(aiRouter);
router.use(usersRouter);

export default router;
