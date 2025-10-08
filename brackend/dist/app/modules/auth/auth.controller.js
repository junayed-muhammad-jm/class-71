"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const catcAsync_1 = require("../../utils/catcAsync");
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const auth_services_1 = require("./auth.services");
const login = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const user = await auth_services_1.AuthServices.login(req.body, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " users logged successfully",
        user: user,
    });
});
exports.AuthController = {
    login,
};
//# sourceMappingURL=auth.controller.js.map