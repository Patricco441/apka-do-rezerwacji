import type { Config } from "drizzle-kit";

const config: Config = {
  dialect: "postgresql",
  schema: "./src/schema",
  out: "./drizzle"
};

export default config;
