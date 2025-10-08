import { NextFunction, Request, Response } from "express";
import { catsAsync } from "../../utils/catcAsync";
import httpStatus from "http-status-codes";
import { AuthServices } from "./auth.services";
const login = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await AuthServices.login(req.body,res);

    res.status(httpStatus.OK).json({
      status: "success",
      message: " users logged successfully",
      user: user,
    });
  }
);

export const AuthController = {
  login,
};
