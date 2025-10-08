"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthServices = void 0;
const use_model_1 = require("../user/use.model");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await use_model_1.User.findOne({ email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email  doesn't match",
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "password  doesn't match",
        });
    }
    const loginUser = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    return loginUser;
};
exports.AuthServices = {
    login,
};
//# sourceMappingURL=auth.services.js.map