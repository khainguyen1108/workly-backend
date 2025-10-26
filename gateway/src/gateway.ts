import proxy from "express-http-proxy";
import express from "express"

export const gateway = express.Router();

gateway.use("/post", proxy("http://localhost:8001"));

