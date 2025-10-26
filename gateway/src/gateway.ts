import proxy from "express-http-proxy";
import express from "express"
import { environment } from "common/src";

export const gateway = express.Router();

gateway.use("/post", proxy(`http://localhost:${environment.PORT_POST_SERVICE}`));

