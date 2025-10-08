import { Router } from "express";
import { userController } from "./user.controller";
import { createUserValidation } from "./user.validation";
import { validationCheck } from "../../middleware/validaitonCheck";



const router = Router();

router.get("/all-users", userController.getUsers);
router.post(
  "/create-user",
  validationCheck(createUserValidation),
  userController.createUser
);

export const UserRoute = router;
