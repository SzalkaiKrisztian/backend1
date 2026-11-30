import {Router} from "express";
import { deleteDeleteUser, getAllUser, getUserById, postAddUser, putchUpdateUser } from "./controller.ts";

const apiRouter : Router = Router();

apiRouter.get("/users",getAllUser);
apiRouter.get("/user/:id",getUserById);

apiRouter.post("/user",postAddUser);

apiRouter.patch("/user/:id",putchUpdateUser);

apiRouter.delete("/user/:id",deleteDeleteUser);

export default apiRouter;