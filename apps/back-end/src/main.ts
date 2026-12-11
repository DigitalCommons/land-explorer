import dotenv from "dotenv";
import { init, start } from "./server";

dotenv.config();

console.log(process.env.DATABASE_HOST);

init().then(() => start());
