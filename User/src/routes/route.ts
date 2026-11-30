import {Router} from "express";
import { getDefault } from "../controller/controller.ts";

const router : Router = Router();

router.get("/",getDefault);

export default router;