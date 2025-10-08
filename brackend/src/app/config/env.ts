import dotenv from "dotenv";

dotenv.config();

type EnvType = {
  PORT: string;
  BD_URI: string;
};

const envVarsFn = (): EnvType => {
  const requiredEnvVariables: string[] = ["PORT", "BD_URI"];

  requiredEnvVariables.forEach((key: string) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable ${key}`);
    }
  });

  return {
    PORT: process.env.PORT as string,
    BD_URI: process.env.BD_URI as string,
  };
};

export const envVars = envVarsFn();
